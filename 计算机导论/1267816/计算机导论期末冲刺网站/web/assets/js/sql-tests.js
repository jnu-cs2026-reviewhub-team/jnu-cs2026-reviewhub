/* SQL 写题判题用的种子数据：除建表题使用空库外，其余题目共用一套课程/选课示例数据。
   student 7 行、course 4 门（C03 学分初始 3.5 供改学分题检测）、sc 10 条（含未选课的孙八）。 */
export const SQL_SEED = `CREATE TABLE student (sno CHAR(10) PRIMARY KEY, sname VARCHAR(20) NOT NULL, sex CHAR(2), age INT, dept VARCHAR(30));
CREATE TABLE course (cno CHAR(10) PRIMARY KEY, cname VARCHAR(40) NOT NULL, credit DECIMAL(3,1));
CREATE TABLE sc (sno CHAR(10), cno CHAR(10), grade DECIMAL(5,2), PRIMARY KEY(sno,cno));
INSERT INTO student VALUES
  ('2023001','张三','男',21,'计算机'),
  ('2023002','李四','女',20,'计算机'),
  ('2023003','李小明','男',21,'软件工程'),
  ('2023004','王五','女',19,'计算机'),
  ('2023005','赵六','男',24,'网络工程'),
  ('2023006','钱七','女',23,'软件工程'),
  ('2023007','孙八','男',19,'网络工程');
INSERT INTO course VALUES
  ('C01','数据库原理',4.0),
  ('C02','数据结构',2.0),
  ('C03','操作系统',3.5),
  ('C04','计算机网络',2.0);
INSERT INTO sc VALUES
  ('2023001','C01',95),
  ('2023001','C02',82),
  ('2023002','C01',92),
  ('2023002','C03',88),
  ('2023004','C01',78),
  ('2023004','C02',91),
  ('2023003','C02',76),
  ('2023006','C03',89),
  ('2023006','C04',66),
  ('2023005','C04',60);`;

export function seedFor(q) {
  return q && q.id === 'sql-write-1' ? '' : SQL_SEED;
}
