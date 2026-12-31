// 导航与所有课程共用光丝参数。导航配色见theme.css。

export const theme = {
  name: 'ghost-fibers',

  // 页脚右下角署名
  credit: '该主题与UI设计由woteteow参考React Bits与个人设计制成',

  modes: {
    dark: {
      fibers: {
        glowColor: '#3b82f6',
        lineColor: '#dbe8ff',
        secondaryColor: '#8b5cf6',
        gradient: 'depth',
        layers: 3,
        twist: 1.2,
        threads: 72,
        fiberStyle: 'dots',
        depthOfField: 0.85,
        hoverEffect: 'focus',
        intro: true,
        mouseInteraction: true,
        speed: 0.35,
        flow: 0.25,
        scale: 1.15,
        glow: 0.75,
        brightness: 0.85,
        vignette: 0.42,
        grain: 0.04,
        particles: 0.4,
        lightMode: false,
      },
      cursor: {
        spinDuration: 2,
        hideDefaultCursor: true,
        parallaxOn: true,
        cursorColor: '#ffffff',
        cursorColorOnTarget: '#3b82f6',
      },
    },

    light: {
      fibers: {
        glowColor: '#3b82f6',
        lineColor: '#93aee0',
        secondaryColor: '#8b5cf6',
        gradient: 'depth',
        layers: 3,
        twist: 1.2,
        threads: 72,
        fiberStyle: 'dots',
        depthOfField: 0.85,
        hoverEffect: 'focus',
        intro: true,
        mouseInteraction: true,
        speed: 0.35,
        flow: 0.25,
        scale: 1.15,
        glow: 0.35,
        brightness: 0.62,
        vignette: 0.08,
        grain: 0.02,
        particles: 0.25,
        lightMode: true,
      },
      cursor: {
        spinDuration: 2,
        hideDefaultCursor: true,
        parallaxOn: true,
        cursorColor: '#e5342b',
        cursorColorOnTarget: '#e5342b',
        blendMode: 'normal',
      },
    },
  },
};

export default theme;
