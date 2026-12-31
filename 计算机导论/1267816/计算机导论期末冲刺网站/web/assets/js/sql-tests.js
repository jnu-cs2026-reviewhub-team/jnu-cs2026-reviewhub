const SCHEMA = `CREATE TABLE student (sno CHAR(10) PRIMARY KEY, sname VARCHAR(20) NOT NULL, sex CHAR(2), age INT, dept VARCHAR(30));
CREATE TABLE course (cno CHAR(10) PRIMARY KEY, cname VARCHAR(40) NOT NULL, credit DECIMAL(3,1));
CREATE TABLE sc (sno CHAR(10), cno CHAR(10), grade DECIMAL(5,2), PRIMARY KEY(sno,cno));`;

export const SQL_SEED = SCHEMA + `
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

// 同名学生、临界年龄、恰好90分、没有选课的学生和没有学生选的课程。
const BOUNDARIES = SCHEMA + `
INSERT INTO student VALUES
  ('A01','孟李','女',18,'计算机'),
  ('A02','林青','女',19,'计算机'),
  ('A03','林青','男',22,'计算机'),
  ('A04','赵六','男',25,'数学'),
  ('A05','李月','女',20,'数学'),
  ('A06','李方','男',19,'软件工程'),
  ('A07','王晴','女',21,'金融'),
  ('A08','彭风','男',24,'计算机');
INSERT INTO course VALUES
  ('C01','编译原理',3.5),
  ('C02','微积分',3.0),
  ('C03','计算机网络',1.5),
  ('C04','操作系统',4.0),
  ('C99','数据库原理',2.5);
INSERT INTO sc VALUES
  ('A01','C99',90),
  ('A01','C01',55),
  ('A02','C99',96.5),
  ('A02','C01',98),
  ('A03','C99',93),
  ('A04','C03',63),
  ('A04','C99',72),
  ('A05','C01',91),
  ('A06','C04',64),
  ('A07','C01',70);`;

export function seedsFor(q) {
  return q.id === 'sql-write-1' ? [''] : [SQL_SEED, BOUNDARIES];
}
