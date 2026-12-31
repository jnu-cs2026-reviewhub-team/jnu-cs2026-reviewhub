"""在临时目录里导入一门新课，用手机和桌面浏览器从导航进入课程。"""
import json
import os
import shutil
import subprocess
from contextlib import contextmanager
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from tempfile import TemporaryDirectory
from threading import Thread

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
SAMPLE = "browser-example"


def import_sample(tmp):
    site = tmp / "public" / "reviewhub"
    shutil.copytree(ROOT, site, ignore=shutil.ignore_patterns(".git", "node_modules", "__pycache__"))
    data = json.loads((ROOT / "templates/习题集网站框架/course.json").read_text(encoding="utf-8"))
    data.update(id=SAMPLE, title="数据结构练习", group="测试课程")
    data["questions"][0]["hint"] = r"每个元素占用\(4\)字节。"
    src = tmp / "新课.json"
    src.write_text(json.dumps(data, ensure_ascii=False), encoding="utf-8")

    def snapshot():
        return {f.relative_to(site).as_posix(): f.stat().st_mtime_ns for f in site.rglob("*") if f.is_file()}

    def sync(*args):
        subprocess.run(["node", "scripts/sync.mjs", *args, src], cwd=site, check=True)

    before = snapshot()
    sync("--check")
    assert before == snapshot(), "预览不应改动文件"
    sync()
    after = snapshot()
    changed = {f for f in before.keys() | after.keys() if before.get(f) != after.get(f)}
    assert changed == {f"courses/{SAMPLE}/course.json", "framework/catalog.js"}, changed
    sync()
    assert after == snapshot(), "重复导入不应重写文件"
    subprocess.run(["node", "scripts/sync.mjs"], cwd=site, check=True)
    assert after == snapshot(), "未改内容时全量同步不应重写文件"
    subprocess.run(["node", "scripts/check-all.mjs"], cwd=site, check=True)


class Handler(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


@contextmanager
def serve(folder):
    ThreadingHTTPServer.request_queue_size = 128
    with ThreadingHTTPServer(("127.0.0.1", 0), partial(Handler, directory=folder)) as server:
        worker = Thread(target=server.serve_forever, daemon=True)
        worker.start()
        try:
            yield f"http://127.0.0.1:{server.server_port}/reviewhub/"
        finally:
            server.shutdown()
            worker.join()


def open_site(page, url):
    page.goto(url, wait_until="networkidle")
    page.wait_for_selector(f'[data-course="{SAMPLE}"]')
    cards = page.locator("#sites [data-course]")
    assert cards.count() == page.evaluate("REVIEWHUB_SITES.length")
    assert not page.locator('input[type=file],iframe').count()
    assert page.locator("[data-act=theme] svg").count() == 1
    assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
    assert page.locator(".hero h1").evaluate("e=>getComputedStyle(e).userSelect") == "none"
    assert page.locator(".mark svg").get_attribute("width") == "16"
    assert page.locator("#ghost-back-top svg").get_attribute("width") == "15"
    assert page.locator("#themeBtn svg").get_attribute("width") == "16"
    return {c.get_attribute("data-course"): c.locator(".btn-accent").evaluate("a=>a.href") for c in cards.all()}


def check_modal_cursor(page):
    # The custom home cursor is below native modal dialogs in the top layer.
    for _ in range(2):
        for trigger, dialog, button in (
            ("[data-news]", ".rh-notice", "[data-dismiss]"),
            (".skin-toggle", "#rh-skin-overlay", "[data-skin=plain]"),
        ):
            page.locator(trigger).hover()
            page.wait_for_function(
                "s => getComputedStyle(document.querySelector(s)).cursor === 'none'",
                arg=trigger,
            )
            page.locator(trigger).click()
            control = page.locator(dialog + " " + button)
            control.hover()
            assert control.evaluate("e => getComputedStyle(e).cursor") == "pointer"
            assert page.locator(".target-cursor").evaluate(
                "e => getComputedStyle(e).display"
            ) == "none"
            page.keyboard.press("Escape")
            page.locator(dialog).wait_for(state="detached")
            page.locator(trigger).hover()
            page.wait_for_function(
                "s => getComputedStyle(document.querySelector(s)).cursor === 'none'",
                arg=trigger,
            )
            assert page.locator(".target-cursor").evaluate(
                "e => getComputedStyle(e).display"
            ) != "none"
        page.locator("[data-act=theme]").click()


def check_course(page, url):
    links = open_site(page, url)
    assert not page.locator("dialog[open]").count()
    assert not page.locator("#sites a[href*='github.com']:visible").count()
    page.click("[data-detail]")
    assert page.locator("#sites a[href*='github.com']:visible").count() == len(links)
    page.click("[data-detail]")
    assert links[SAMPLE] == url + "learn/?course=" + SAMPLE
    if page.viewport_size["width"] >= 700:
        check_modal_cursor(page)
    page.click(".skin-toggle")
    page.click("dialog [data-skin=plain]")
    page.keyboard.press("Escape")
    page.wait_for_selector("#rh-skin-overlay", state="detached")
    assert links == open_site(page, url)
    assert page.evaluate("document.documentElement.dataset.skin") == "plain"
    page.locator(f'[data-course="{SAMPLE}"] .btn-accent').click()
    page.wait_for_selector(".rh-course")
    assert page.url == links[SAMPLE]
    assert page.evaluate("document.documentElement.dataset.siteSkin") == "plain"
    assert not page.locator("input[type=file]").count()
    page.click(".rh-topic[data-id=stack]")
    page.locator("[data-do=all],[data-do=test]").first.click()
    assert page.locator("[data-q]").count()

    def cmd(action):
        page.locator(f'[data-cmd="{action}"]').first.click()

    cmd("home")
    page.goto(links[SAMPLE] + "&question=s-pop")
    page.fill('[data-blank="0"]', "七个")
    page.fill('[data-blank="1"]', "9")
    cmd("home")
    # 模拟上个版本在当前题之前还有一道后来撤掉的题。
    page.evaluate("""key => {
        const state = JSON.parse(localStorage[key]);
        state.session.ids.unshift('retired');
        state.session.index++;
        localStorage[key] = JSON.stringify(state);
    }""", "reviewhub.course." + SAMPLE + ".v1")
    page.goto(url)
    page.click(".rh-resume")
    page.wait_for_selector('[data-blank="0"]')
    assert page.input_value('[data-blank="0"]') == "七个"
    cmd("submit")
    assert "1/2" in page.inner_text(".rh-feedback")
    cmd("accept")
    assert "2/2" in page.inner_text(".rh-feedback")
    cmd("home")
    page.reload(wait_until="networkidle")
    assert not page.locator("[data-cmd=mistakes]").count()
    cmd("exam")
    page.click("#begin")
    assert page.locator("[data-q]").count() == 8
    assert page.locator(".rh-material").count() == 1
    assert not page.locator("[data-hint],.rh-feedback,.rh-reference").count()
    page.fill("[data-written]", "先把起点标成已访问，再入队。")
    page.reload(wait_until="networkidle")
    assert "先把起点" in page.input_value("[data-written]")
    cmd("finish")
    page.click("#finish")
    cmd("pending")
    for item in page.locator("[data-rubric]").all():
        item.check()
    cmd("rate")
    assert "4/4" in page.inner_text(".rh-feedback")
    cmd("results")
    assert "4/13" in page.inner_text(".rh-result")
    return links


def check_native(page, links):
    for site in ("xiandai", "gaoshu", "cquiz"):
        page.goto(links[site], wait_until="networkidle")
        page.locator('[data-act="start:set"]').first.click()
        assert page.locator(".qstem").first.evaluate("e=>getComputedStyle(e).userSelect") == "none"
        if site == "cquiz":
            page.click('[data-act=opt][data-v="C"]')
            assert page.locator(".quiz-main .btn.primary").all_inner_texts() == ["提交答案"]
            assert "未提交" in page.locator(".sheet .cur").get_attribute("aria-label")
            page.click("[data-act=next]")
            page.click("[data-act=prev]")
            assert page.locator(".opt.sel").count() == 1
            page.click("[data-act=confirm]")
            assert "下一题" in page.inner_text(".quiz-main .btn.primary")
            if page.locator(".sheet-fab").is_visible():
                page.click(".sheet-fab")
            sizes = page.locator(".legend i").evaluate_all("es=>es.map(e=>e.offsetHeight)")
            assert sizes and all(0 < h < 20 for h in sizes), sizes
            page.click('[data-act=jump][data-i="25"]')
        field = page.locator("#ansInput" if site == "cquiz" else "#calcDraft")
        assert field.evaluate("e=>getComputedStyle(e).userSelect") == "text"
        field.fill("正在写的草稿")
        field.evaluate("el=>{window.draft=el; el.setSelectionRange(2,4)}")
        old = page.evaluate("document.documentElement.dataset.theme")
        page.click("[data-act=theme]")
        page.wait_for_function("old=>document.documentElement.dataset.theme!==old", arg=old)
        assert field.evaluate("e=>[e===draft,e.selectionStart,e.selectionEnd,e.value]") == [True,2,4,"正在写的草稿"]
    field.fill("(y % 2 != 0) || (y % 2 == 1)")
    page.click("[data-act=submit]")
    page.wait_for_selector(".fb.no")
    page.click("[data-act=override]")
    page.wait_for_selector(".fb.ok")
    page.click("[data-act=exit]")
    page.reload(wait_until="networkidle")
    page.click('[data-act="view:wrong"]')
    assert not page.locator(".book-item").count()
    assert page.evaluate("!JSON.parse(localStorage['cquiz.v1']).wrong['s1-fill-1']")
    assert page.evaluate("JSON.parse(localStorage['cquiz.v1']).progress['s1-fill-1']") == "ok"
    page.click("[data-act=home]")
    page.click('[data-act="start:exam"]')
    if page.locator(".sheet-fab").is_visible():
        page.click(".sheet-fab")
    page.locator("[data-act=jump]").last.click()
    if page.locator(".opt").count():
        page.locator(".opt").first.click()
    else:
        page.locator("#ansInput,[data-blank]").first.fill("ab")
    assert "1/50" in page.inner_text(".sheet [data-count]")
    assert page.locator(".quiz-main .btn.primary").all_inner_texts() == ["交卷"]
    messages = []

    def cancel(dialog):
        messages.append(dialog.message)
        dialog.dismiss()

    page.once("dialog", cancel)
    page.click("[data-act=next]")
    assert len(messages) == 1 and "49" in messages[0]
    assert "1/50" in page.inner_text(".sheet [data-count]")
    page.once("dialog", lambda dialog: dialog.accept())
    page.locator("body").press("ArrowRight")
    page.wait_for_selector(".result-info")
    page.reload(wait_until="networkidle")
    page.click('[data-act="result:last"]')
    page.wait_for_selector(".result-info")


def check_keys(page, links):
    for site, qid in (("xiandai", "o-ch1-1-q1"), ("gaoshu", "o-ch1-1-q1-s1"), ("cquiz", "s1-choice-1")):
        page.goto(links[site]+"?question="+qid, wait_until="networkidle")
        page.wait_for_selector(".qcard .opt")
        page.keyboard.press("Control+f")
        page.keyboard.press("a")
        page.wait_for_selector(".opt.sel")
        assert page.locator(".qcard .fav").get_attribute("aria-pressed") == "false"
        page.keyboard.press("Control+Enter")
        page.wait_for_selector(".fb")


def check_practice(page, links):
    for site in ("jidao", "quyu"):
        page.goto(links[site], wait_until="networkidle")
        if site == "jidao":
            page.locator("[data-act=go][data-v=sql]").first.click()
            page.locator("[data-act=start][data-val=read]").first.click()
            page.wait_for_selector(".sql-table")
        else:
            page.click("[data-act=next-learning]")
        page.wait_for_selector(".rh-run")
        assert page.locator(".q-stem").first.evaluate("e=>getComputedStyle(e).userSelect") == "none"
        info = page.locator(".rh-question-meta")
        assert info.locator(".report-link").is_visible()
        info.locator("summary").click()
        assert info.locator(".q-meta").is_visible()
        info.locator("summary").click()
        menu = page.locator(".rh-menu")
        if page.viewport_size["width"] < 700:
            menu.click()
            assert page.locator("#nav").is_visible()
            page.keyboard.press("Escape")
            assert menu.get_attribute("aria-expanded") == "false"
        page.locator("[data-act=pick-opt]").first.click()
        page.click("[data-act=submit-q]")
        before = page.inner_text(".feedback")
        page.click("[data-concept]")
        page.wait_for_selector(".rh-study-dialog [data-do=read]")
        page.keyboard.press("Escape")
        assert page.inner_text(".feedback") == before
        page.click("[data-act=next-q]")
        assert "2/" in page.inner_text(".rh-run-head")
        assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")


def check_drafts(page, links):
    for site, first, second in (("jidao", "ref-fill-1", "sql-read-1"),
                                ("quyu", "lt-choice-u1-01", "lt-choice-u1-02")):
        def start(qid):
            page.goto(links[site]+"?question="+qid, wait_until="networkidle")
            page.wait_for_selector(".rh-run")

        fill = page.locator("[data-input=practice-fill]").first
        choice = page.locator("[data-act=pick-opt][data-k=B]")
        start(first)
        if site == "jidao":
            assert fill.evaluate("e=>getComputedStyle(e).userSelect") == "text"
            fill.fill("未交的草稿")
        else:
            choice.click()
        start(second)
        page.click("[data-act=pick-opt][data-k=A]")
        start(first)
        if site == "jidao":
            assert fill.input_value() == "未交的草稿"
        else:
            assert choice.get_attribute("aria-pressed") == "true"
        start(second)
        assert page.locator("[data-act=pick-opt][data-k=A]").get_attribute("aria-pressed") == "true"


def check_review(browser, url, links, width):
    page = browser.new_page(viewport={"width":width,"height":844}, locale="zh-CN",
                            has_touch=width < 700, is_mobile=width < 700)
    page.set_default_timeout(9000)
    # 先在两个真实题目上答错，再从总导航回来。两题的正确选项分别是A和C。
    for number in (1, 2):
        page.goto(links["xiandai"] + "?question=o-ch1-1-q" + str(number))
        page.click("[data-act=opt][data-v=B]")
        page.click("[data-act=confirm]")
        page.wait_for_selector(".fb.no")
    page.evaluate("localStorage.setItem('reviewhub.notice.seen','27.1.1')")
    page.goto(url, wait_until="networkidle")
    assert not page.locator("dialog[open]").count()
    page.click("[data-news]")
    assert "GitHub" not in page.locator(".rh-notice").inner_text()
    assert not page.locator("[data-notice=support]").count()
    page.click("[data-dismiss]")
    retry = page.locator("[data-course=xiandai] .rh-retry")
    assert "2道错题" in retry.inner_text()
    retry.click()
    page.wait_for_selector(".qcard")
    assert page.locator(".sheet-fab b").text_content() == "1/2"
    assert not page.locator(".fb,.opt.correct,.opt.sel").count()
    page.goto(url, wait_until="networkidle")
    # 移到标题上再点，验证悬停时整张卡仍然可点。
    title = page.locator("[data-course=xiandai] h3")
    title.scroll_into_view_if_needed()
    pos = title.bounding_box()
    x, y = pos["x"] + 12, pos["y"] + 12
    page.mouse.move(x, y)
    assert page.evaluate("p=>!!document.elementFromPoint(...p).closest('.btn-accent')", [x, y])
    page.mouse.click(x, y)
    page.wait_for_selector(".rh-start")
    if page.locator(".rh-menu").is_visible():
        page.click(".rh-menu")
    page.locator('[data-act="view:wrong"]').first.click()
    page.wait_for_selector(".book-item")
    assert page.locator(".book-item").count() == 2
    assert not page.locator(".book-opt.ok, .rh-solution:visible").count()
    first = page.locator(".book-item").first
    first.locator("summary").click()
    assert first.locator(".rh-solution").is_visible()
    first.locator(".fav").click()
    assert first.locator(".fav").get_attribute("aria-pressed") == "true"
    assert first.locator(".rh-solution").is_visible()
    first.locator('[data-act="practice:one"]').click()
    page.wait_for_selector(".qcard")
    assert not page.locator(".fb,.opt.correct,.opt.sel").count()
    # 自测的提示和解答独立展开，读完不会改动做题记录。
    page.goto(links["xiandai"] + "?topic=multiply")
    quiz = page.locator(".rh-recall")
    quiz.wait_for()
    previous = page.evaluate("localStorage['xiandai.v1']")
    assert not quiz.locator("details p:visible").count()
    quiz.locator("summary").first.click()
    assert quiz.locator("details p:visible").count() == 1
    quiz.locator("summary").last.click()
    assert quiz.locator("details").last.locator("p").first.is_visible()
    assert quiz.locator(".katex").count() and not quiz.locator(".katex-error").count()
    assert quiz.evaluate("e=>e.scrollWidth<=e.clientWidth")
    assert page.evaluate("localStorage['xiandai.v1']") == previous
    page.close()
    print(f"{width}像素通过首页重练两道错题、整卡进入、展开解答、收藏、单题重练和分步自测")


def check_tabs(browser, url):
    context = browser.new_context(locale="zh-CN")
    first, second = context.new_page(), context.new_page()
    second.goto(url, wait_until="networkidle")
    first.goto(url+"?question=s3-choice-8")
    first.click("[data-act=opt][data-v=B]")
    first.click("[data-act=confirm]")
    first.click("[data-act=fav]")
    second.bring_to_front()
    second.locator('[data-act="start:set"]').first.click()
    second.click("[data-act=opt][data-v=A]")
    second.click("[data-act=confirm]")
    second.click("[data-act=fav]")
    first.close()
    second.reload(wait_until="networkidle")
    saved = second.evaluate("JSON.parse(localStorage['cquiz.v1'])")
    assert saved["progress"] == {"s3-choice-8":"ok", "s1-choice-1":"no"}, saved["progress"]
    assert set(saved["fav"]) == set(saved["progress"])
    assert saved["wrong"] == {"s1-choice-1":1}
    assert saved["session"]["ids"][0] == "s1-choice-1"
    second.locator("[data-resume]").first.click()
    second.wait_for_selector(".fb.no")
    context.close()
    print("两个页面的答案、错题和收藏都保留，关闭旧页后仍能继续新练习")


def run(browser, url, width):
    page = browser.new_page(viewport={"width":width, "height":844}, locale="zh-CN",
                            has_touch=width < 700, is_mobile=width < 700)
    page.set_default_timeout(9000)
    errors = []
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.on("response", lambda r: errors.append((r.status, r.url)) if r.status >= 400 else None)
    links = check_course(page, url)
    check_review(browser, url, links, width)
    if width == 1366:
        check_tabs(browser, links["cquiz"])
    check_native(page, links)
    check_keys(page, links)
    check_practice(page, links)
    check_drafts(page, links)
    page.close()
    assert not errors, errors
    print(f"{width}像素通过示例课和五科的导航、续练、交卷、自评、快捷键、回看讲解与切换外观")


if __name__ == "__main__":
    with TemporaryDirectory(prefix="reviewhub-browser-") as folder:
        tmp = Path(folder)
        import_sample(tmp)
        with serve(tmp / "public") as url, sync_playwright() as playwright:
            browser = playwright.chromium.launch(channel=os.getenv("BROWSER_CHANNEL"))
            for width in (390, 1366):
                run(browser, url, width)
            browser.close()
