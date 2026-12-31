// ── 首次自動匯入 2026 生活費用資料 ───────────────────────
function autoImport() {
  if (localStorage.getItem('fin_imported_2026_v4')) return;
  const cats = [
    {id:'c1', type:'expense', name:'餐飲',    color:'#f97316', icon:'🍽️'},
    {id:'c2', type:'expense', name:'交通',    color:'#3b82f6', icon:'🚗'},
    {id:'c3', type:'expense', name:'購物',    color:'#ec4899', icon:'🛍️'},
    {id:'c4', type:'expense', name:'娛樂',    color:'#8b5cf6', icon:'🎮'},
    {id:'c5', type:'expense', name:'醫療',    color:'#ef4444', icon:'💊'},
    {id:'c6', type:'expense', name:'住房',    color:'#6b7280', icon:'🏠'},
    {id:'c7', type:'expense', name:'水電通訊', color:'#14b8a6', icon:'💡'},
    {id:'c8', type:'expense', name:'教育',    color:'#f59e0b', icon:'📚'},
    {id:'c9', type:'expense', name:'其他支出', color:'#94a3b8', icon:'📦'},
    {id:'cd1',type:'expense', name:'飲料',    color:'#0ea5e9', icon:'🧃'},
    {id:'cd2',type:'expense', name:'菸',      color:'#78716c', icon:'🚬'},
    {id:'cd3',type:'expense', name:'訂閱費',  color:'#7c3aed', icon:'📱'},
    {id:'i1', type:'income',  name:'薪資',    color:'#22c55e', icon:'💼'},
    {id:'i2', type:'income',  name:'獎金',    color:'#84cc16', icon:'🎁'},
    {id:'i3', type:'income',  name:'投資',    color:'#06b6d4', icon:'📈'},
    {id:'i4', type:'income',  name:'副業',    color:'#a78bfa', icon:'💻'},
    {id:'i5', type:'income',  name:'其他收入', color:'#94a3b8', icon:'💰'},
    {id:'ct1',type:'expense', name:'旅遊',     color:'#10b981', icon:'✈️'},
    {id:'ct2',type:'expense', name:'稅金',     color:'#dc2626', icon:'🏛️'},
  ];
  const raw = [
    ['2026-01-01','c2',3000,'expense','機車分期(14/24)'],['2026-01-01','cd3',479,'expense','Youtube訂閱'],['2026-01-01','cd3',380,'expense','Netflix'],['2026-01-01','c9',8000,'expense','給李幸津的(10/12)'],['2026-01-01','c3',6335,'expense','電競筆電(1/6)'],['2026-01-01','cd1',130,'expense','飲料'],['2026-01-01','c1',120,'expense','晚餐'],
    ['2026-01-02','c1',95,'expense','午餐'],['2026-01-02','c7',2997,'expense','凱擘大寬頻'],
    ['2026-01-03','c1',100,'expense','午餐'],['2026-01-03','c1',205,'expense','晚餐 滷味+魷魚羹'],['2026-01-03','cd2',1940,'expense','免稅菸*2'],
    ['2026-01-04','cd1',55,'expense','飲料'],['2026-01-04','c4',950,'expense','台北車展門票'],['2026-01-04','c2',100,'expense','加油'],
    ['2026-01-05','cd2',150,'expense','菸'],['2026-01-05','c1',65,'expense','早餐'],['2026-01-05','c2',25,'expense','停車費+飲料'],['2026-01-05','c1',140,'expense','晚餐'],
    ['2026-01-06','c1',151,'expense','午餐'],['2026-01-06','c1',165,'expense','晚餐'],
    ['2026-01-07','c1',69,'expense','早餐'],['2026-01-07','c1',53,'expense','午餐'],
    ['2026-01-08','c1',55,'expense','早餐'],['2026-01-08','cd1',32,'expense','飲料'],['2026-01-08','c1',107,'expense','午餐'],['2026-01-08','c1',140,'expense','晚餐 八方雲集'],
    ['2026-01-09','i1',47282,'income','12月薪資'],['2026-01-09','i2',20209,'income','分紅獎金'],['2026-01-09','c1',150,'expense','午餐'],['2026-01-09','cd1',24,'expense','飲料'],
    ['2026-01-10','c1',40,'expense','泡麵'],['2026-01-10','c1',72,'expense','麵包'],['2026-01-10','c4',1010,'expense','遊戲'],['2026-01-10','c2',80,'expense','停車費'],
    ['2026-01-11','cd1',35,'expense','綠茶'],
    ['2026-01-12','c1',40,'expense','早餐'],['2026-01-12','c1',61,'expense','午餐'],['2026-01-12','c1',160,'expense','晚餐'],
    ['2026-01-13','c1',60,'expense','早餐'],['2026-01-13','c1',160,'expense','晚餐'],
    ['2026-01-14','c1',40,'expense','點心'],['2026-01-14','c1',340,'expense','成功牛排'],['2026-01-14','cd1',85,'expense','飲料'],
    ['2026-01-15','c1',55,'expense','早餐'],['2026-01-15','c1',119,'expense','午餐'],
    ['2026-01-16','c1',40,'expense','早餐'],['2026-01-16','c1',170,'expense','午餐'],['2026-01-16','c1',180,'expense','消夜 神州窯烤'],
    ['2026-01-17','c1',135,'expense','早午餐'],['2026-01-17','cd1',105,'expense','飲料'],
    ['2026-01-18','cd1',1000,'expense','星巴克儲值'],['2026-01-18','c3',1000,'expense','蒜蒜屋蒜醬'],
    ['2026-01-19','c1',124,'expense','午餐'],['2026-01-19','c3',135,'expense','全聯 買菜'],
    ['2026-01-20','c2',100,'expense','加油'],['2026-01-20','c1',81,'expense','午餐'],['2026-01-20','cd1',15,'expense','飲料'],['2026-01-20','c1',140,'expense','晚餐'],
    ['2026-01-21','c1',30,'expense','早餐'],['2026-01-21','cd1',70,'expense','飲料'],['2026-01-21','c4',100,'expense','今彩539'],
    ['2026-01-22','c1',40,'expense','早餐'],['2026-01-22','c1',147,'expense','午餐+咖啡'],['2026-01-22','cd1',25,'expense','飲料'],
    ['2026-01-23','c1',100,'expense','早餐'],['2026-01-23','c1',105,'expense','午餐'],['2026-01-23','c7',683,'expense','電費'],['2026-01-23','c4',980,'expense','打麻將 輸給Cindy'],
    ['2026-01-24','c1',190,'expense','滷味'],['2026-01-24','c1',352,'expense','饅頭包子'],['2026-01-24','cd1',28,'expense','水'],
    ['2026-01-25','c1',80,'expense','肉丸'],['2026-01-25','cd1',70,'expense','迷克夏'],
    ['2026-01-26','c1',163,'expense','午餐'],['2026-01-26','c4',2500,'expense','英雄聯盟'],
    ['2026-01-27','c1',165,'expense','晚餐'],['2026-01-28','c1',250,'expense','晚餐'],['2026-01-30','c1',140,'expense','晚餐'],
    ['2026-02-01','c2',6000,'expense','機車分期(15、16/24)'],['2026-02-01','cd3',479,'expense','Youtube訂閱'],['2026-02-01','cd3',380,'expense','Netflix'],['2026-02-01','c9',8000,'expense','給李幸津的(11/12)'],['2026-02-01','c3',6333,'expense','電競筆電(2/6)'],['2026-02-01','c7',163,'expense','水費'],
    ['2026-02-02','c2',88,'expense','加油'],['2026-02-02','c1',35,'expense','早餐'],['2026-02-02','c1',79,'expense','午餐'],['2026-02-02','cd1',49,'expense','飲料'],
    ['2026-02-03','c1',76,'expense','午餐'],['2026-02-03','cd1',29,'expense','蠻牛'],['2026-02-03','c1',230,'expense','晚餐'],
    ['2026-02-04','c1',30,'expense','早餐'],['2026-02-04','cd1',20,'expense','綠茶'],
    ['2026-02-05','c1',170,'expense','午餐'],
    ['2026-02-06','i5',500,'income','發票中獎'],['2026-02-06','c1',9,'expense','早餐'],['2026-02-06','cd1',149,'expense','飲料'],['2026-02-06','c1',135,'expense','午餐'],['2026-02-06','cd1',202,'expense','五十嵐'],['2026-02-06','cd2',150,'expense','菸'],['2026-02-06','i5',150,'income','打麻將贏'],['2026-02-06','i2',15000,'income','年終會獎金'],['2026-02-06','i2',1000,'income','體檢禮金'],
    ['2026-02-07','c1',210,'expense','晚餐'],['2026-02-07','c2',1262,'expense','加油'],['2026-02-07','i4',10000,'income','賣筆電給大哥'],
    ['2026-02-08','c1',135,'expense','午餐'],['2026-02-08','c9',8000,'expense','贊助大哥的平板'],
    ['2026-02-09','c1',51,'expense','早餐'],['2026-02-09','c1',145,'expense','晚餐'],
    ['2026-02-10','i1',49625,'income','一月份薪資'],['2026-02-10','i2',149620,'income','年終獎金'],['2026-02-10','c9',50000,'expense','購買009816基金'],['2026-02-10','i4',4200,'income','過年代理值班'],['2026-02-10','c1',50,'expense','早餐'],['2026-02-10','c1',55,'expense','午餐'],
    ['2026-02-11','cd1',145,'expense','飲料'],['2026-02-11','c3',3100,'expense','外套'],['2026-02-11','c2',40,'expense','停車費'],['2026-02-11','c1',175,'expense','消夜'],
    ['2026-02-12','c1',97,'expense','午餐'],['2026-02-12','cd2',175,'expense','菸+飲料'],['2026-02-12','c1',210,'expense','消夜'],
    ['2026-02-13','c1',65,'expense','早餐'],['2026-02-13','cd1',45,'expense','飲料'],['2026-02-13','c2',101,'expense','加油'],['2026-02-13','c4',3080,'expense','打麻將'],
    ['2026-02-14','c3',5000,'expense','汽車頂棚'],['2026-02-14','cd1',84,'expense','午後紅茶'],['2026-02-14','c3',5800,'expense','行車紀錄器+腳踏墊'],['2026-02-14','c1',285,'expense','衛生紙+21點港式'],['2026-02-14','c2',1000,'expense','ETC儲值'],['2026-02-14','cd2',330,'expense','菸+水'],['2026-02-14','i5',560,'income','打麻將贏'],
    ['2026-02-15','c1',155,'expense','午餐'],['2026-02-15','c9',50,'expense','金紙'],['2026-02-15','c3',129,'expense','鑰匙套'],
    ['2026-02-16','c9',40,'expense','紅包袋'],['2026-02-16','c9',100,'expense','拜拜'],['2026-02-16','c4',1000,'expense','刮刮樂'],['2026-02-16','i5',5200,'income','父母紅包'],['2026-02-16','c2',50000,'expense','購買二手車 VW-GOLF'],
    ['2026-02-17','c4',200,'expense','大樂透'],['2026-02-17','cd2',365,'expense','菸+咖啡'],
    ['2026-02-18','i5',300,'income','刮刮樂中獎'],['2026-02-18','c1',21,'expense','蘿蔔'],['2026-02-18','i5',640,'income','射龍門'],
    ['2026-02-19','c4',320,'expense','寶可夢'],['2026-02-19','cd2',345,'expense','菸'],
    ['2026-02-20','c1',1000,'expense','麥當勞'],['2026-02-21','c1',195,'expense','午餐'],
    ['2026-02-22','c3',1000,'expense','買衣服'],['2026-02-22','c2',40,'expense','停車費'],['2026-02-22','cd1',20,'expense','水'],
    ['2026-02-23','c1',150,'expense','午餐'],
    ['2026-02-24','c1',30,'expense','早餐'],['2026-02-24','c1',119,'expense','午餐+飲料'],['2026-02-24','c2',94,'expense','加油'],['2026-02-24','c1',80,'expense','晚餐'],['2026-02-24','cd2',300,'expense','菸'],
    ['2026-02-25','c1',21,'expense','午餐'],['2026-02-25','c1',225,'expense','晚餐'],['2026-02-25','c1',52,'expense','零食'],
    ['2026-02-26','c7',1637,'expense','電話費'],['2026-02-26','c9',149,'expense','螺絲'],
    ['2026-02-27','c1',100,'expense','早午餐'],['2026-02-27','c2',1139,'expense','加油'],['2026-02-27','c9',300,'expense','虎爺廟'],['2026-02-27','cd2',2090,'expense','菸'],
    ['2026-02-28','c1',145,'expense','早午餐'],['2026-02-28','c4',1780,'expense','寶可夢'],['2026-02-28','cd1',30,'expense','咖啡'],['2026-02-28','c9',76,'expense','行動電源租借'],['2026-02-28','c2',50,'expense','停車費'],['2026-02-28','i5',300,'income','打麻將贏'],
    ['2026-03-01','cd3',479,'expense','Youtube訂閱'],['2026-03-01','cd3',380,'expense','Netflix'],['2026-03-01','c9',8000,'expense','給李幸津的(12/12)'],['2026-03-01','c3',6333,'expense','電競筆電(3/6)'],['2026-03-01','cd1',1000,'expense','星巴克儲值'],['2026-03-01','c1',265,'expense','午餐'],['2026-03-01','c1',54,'expense','冰淇淋'],['2026-03-01','c9',57,'expense','行動電源租借'],['2026-03-01','c4',600,'expense','寶可夢'],['2026-03-01','c1',150,'expense','晚餐'],
    ['2026-03-02','c9',829,'expense','驅蚊貼片'],['2026-03-02','c1',151,'expense','早午餐'],['2026-03-02','c1',199,'expense','晚餐'],
    ['2026-03-03','c1',94,'expense','午餐'],
    ['2026-03-04','c1',65,'expense','早餐'],['2026-03-04','c1',55,'expense','午餐'],['2026-03-04','c1',130,'expense','豆腐'],['2026-03-04','i5',411,'income','沙拉醬退款'],
    ['2026-03-05','c1',30,'expense','早餐'],['2026-03-05','cd1',115,'expense','飲料'],['2026-03-05','c1',94,'expense','午餐'],
    ['2026-03-06','c1',79,'expense','午餐'],['2026-03-06','c2',85,'expense','加油'],['2026-03-06','c1',197,'expense','炸雞外送'],
    ['2026-03-07','c1',160,'expense','早午餐'],
    ['2026-03-08','c2',1000,'expense','加油'],['2026-03-08','c3',1300,'expense','費仔T恤'],['2026-03-08','cd2',2200,'expense','洗車+菸'],
    ['2026-03-09','c1',40,'expense','早餐'],['2026-03-09','c1',200,'expense','午餐'],['2026-03-09','c3',4500,'expense','汽車腳踏墊'],
    ['2026-03-10','c1',104,'expense','午餐'],['2026-03-10','c1',170,'expense','晚餐'],['2026-03-10','i1',49531,'income','二月份薪資'],
    ['2026-03-11','c1',152,'expense','午餐'],['2026-03-11','c1',140,'expense','買菜'],
    ['2026-03-12','c1',85,'expense','早午餐'],['2026-03-13','c1',61,'expense','午餐'],
    ['2026-03-14','c1',100,'expense','午餐'],['2026-03-14','c2',195,'expense','UG++停車'],['2026-03-14','c1',100,'expense','晚餐'],
    ['2026-03-15','c1',80,'expense','肉圓'],['2026-03-16','c1',110,'expense','午餐'],
    ['2026-03-17','c1',109,'expense','午餐'],['2026-03-17','c9',3600,'expense','爸生日紅包'],
    ['2026-03-18','c1',30,'expense','早餐'],['2026-03-18','c1',189,'expense','午餐'],['2026-03-18','c2',100,'expense','加油'],
    ['2026-03-19','c1',94,'expense','午餐'],
    ['2026-03-20','c1',30,'expense','早餐'],['2026-03-20','c1',73,'expense','午餐'],['2026-03-20','c1',125,'expense','晚餐'],
    ['2026-03-21','c1',185,'expense','午餐'],['2026-03-21','c2',120,'expense','洗車'],['2026-03-21','c3',2503,'expense','愛買'],
    ['2026-03-22','c2',999,'expense','加油'],
    ['2026-03-23','c1',207,'expense','早午餐'],['2026-03-23','c1',130,'expense','蛤蠣'],
    ['2026-03-24','c1',30,'expense','早餐'],['2026-03-24','c7',792,'expense','電費'],
    ['2026-03-25','c1',170,'expense','午餐'],['2026-03-25','c7',2997,'expense','凱擘大寬頻'],
    ['2026-03-26','c1',99,'expense','午餐'],
    ['2026-03-27','cd1',1000,'expense','星巴克儲值'],['2026-03-27','c1',165,'expense','晚餐'],
    ['2026-03-28','c9',100,'expense','金紙'],['2026-03-28','c1',270,'expense','神州窯烤'],
    ['2026-03-29','c1',285,'expense','早餐'],['2026-03-29','c3',528,'expense','車罩'],['2026-03-29','c2',100,'expense','加油'],['2026-03-29','c9',1313,'expense','捕蚊燈'],['2026-03-29','c4',680,'expense','百靈果脫口秀'],
    ['2026-03-30','c1',30,'expense','早餐'],['2026-03-30','c1',149,'expense','午餐'],['2026-03-30','cd1',82,'expense','咖啡'],
    ['2026-03-31','c1',170,'expense','午餐'],
    ['2026-04-01','c2',6000,'expense','機車分期(17、18/24)'],['2026-04-01','cd3',479,'expense','Youtube訂閱'],['2026-04-01','cd3',380,'expense','Netflix'],['2026-04-01','c3',6333,'expense','電競筆電(4/6)'],['2026-04-01','c1',100,'expense','午餐'],['2026-04-01','c5',2600,'expense','按摩'],['2026-04-01','c4',2500,'expense','遊戲'],['2026-04-01','c9',150,'expense','郵局換卡'],
    ['2026-04-02','c1',73,'expense','午餐'],
    ['2026-04-03','cd1',105,'expense','飲料'],['2026-04-03','c1',140,'expense','炸雞'],
    ['2026-04-04','c4',999,'expense','金礦928'],['2026-04-04','cd1',873,'expense','濃萃美式*28杯'],
    ['2026-04-05','c1',205,'expense','炸雞'],['2026-04-05','c1',230,'expense','康康豬'],['2026-04-05','c7',170,'expense','水費'],
    ['2026-04-06','c1',130,'expense','飲料+肉丸'],['2026-04-06','c9',1160,'expense','擴香'],
    ['2026-04-07','c1',30,'expense','早餐'],['2026-04-07','c1',55,'expense','午餐'],['2026-04-07','c1',160,'expense','晚餐'],['2026-04-07','i5',500,'income','統一發票中獎'],
    ['2026-04-08','c1',139,'expense','午餐'],['2026-04-08','c1',190,'expense','晚餐'],
    ['2026-04-09','c1',150,'expense','午餐'],['2026-04-09','cd1',50,'expense','飲料'],
    ['2026-04-10','i1',49337,'income','3月薪資'],['2026-04-10','i2',20209,'income','分紅獎金'],['2026-04-10','c1',125,'expense','午餐'],['2026-04-10','c1',140,'expense','晚餐'],
    ['2026-04-11','c1',140,'expense','晚餐'],
    ['2026-04-12','c1',100,'expense','午餐'],['2026-04-12','c9',300,'expense','虎爺廟拜拜'],['2026-04-12','c4',150,'expense','洗車+今彩539'],['2026-04-12','c1',180,'expense','臭豆腐*3'],
    ['2026-04-13','c1',90,'expense','午餐'],['2026-04-13','c1',45,'expense','洋蔥'],
    ['2026-04-14','c1',71,'expense','午餐'],['2026-04-14','cd1',30,'expense','咖啡'],['2026-04-14','c2',130,'expense','洗車'],
    ['2026-04-15','c1',53,'expense','午餐'],['2026-04-15','c2',95,'expense','加油'],
    ['2026-04-16','c1',135,'expense','午餐'],
    ['2026-04-17','c1',80,'expense','早餐'],['2026-04-17','c1',175,'expense','午餐'],['2026-04-17','c1',175,'expense','晚餐'],
    ['2026-04-18','cd1',80,'expense','西西里咖啡'],['2026-04-18','c5',300,'expense','按摩'],['2026-04-18','cd1',185,'expense','麥香奶茶1箱'],
    ['2026-04-20','c1',30,'expense','早餐'],['2026-04-20','c1',128,'expense','午餐'],['2026-04-20','c1',70,'expense','晚餐'],
    ['2026-04-21','c1',95,'expense','早餐'],['2026-04-21','c7',1416,'expense','電話費'],['2026-04-21','c1',170,'expense','晚餐'],
    ['2026-04-22','c1',35,'expense','早餐'],['2026-04-22','c1',143,'expense','午餐'],
    ['2026-04-23','c1',118,'expense','午餐'],
    ['2026-04-24','c1',183,'expense','早+午餐'],['2026-04-24','cd2',1550,'expense','菸*2條'],
    ['2026-04-25','c1',160,'expense','午餐'],['2026-04-25','c1',66,'expense','高湯包'],['2026-04-25','c4',160,'expense','寶可夢'],
    ['2026-04-27','c1',139,'expense','午餐'],
    ['2026-04-28','c2',93,'expense','加油'],['2026-04-28','cd1',50,'expense','飲料'],['2026-04-28','c2',675,'expense','台中→台北'],['2026-04-28','c6',1943,'expense','洛基大飯店'],['2026-04-28','c1',350,'expense','炸物'],
    ['2026-04-29','c4',120,'expense','扭蛋'],['2026-04-29','c1',120,'expense','得正'],['2026-04-29','c3',1580,'expense','襯衫'],['2026-04-29','c7',46,'expense','水費'],['2026-04-29','c1',763,'expense','晚餐'],['2026-04-29','c2',675,'expense','台北→台中'],['2026-04-29','c2',300,'expense','停車費'],
    ['2026-04-30','c1',45,'expense','早餐'],['2026-04-30','c1',108,'expense','午餐'],['2026-04-30','cd1',70,'expense','飲料'],
    // ── 5 月 ──
    ['2026-05-01','c2',3000,'expense','機車分期(19/24)'],['2026-05-01','cd3',479,'expense','Youtube訂閱'],['2026-05-01','cd3',380,'expense','Netflix'],['2026-05-01','c3',6333,'expense','電競筆電(5/6)'],
    ['2026-05-02','ct2',10632,'expense','114年綜合所得稅'],
    ['2026-05-04','c1',153,'expense','午餐'],
    ['2026-05-05','c1',119,'expense','午餐'],['2026-05-05','c1',65,'expense','晚餐'],
    ['2026-05-06','c1',30,'expense','早餐'],['2026-05-06','c1',161,'expense','午餐'],['2026-05-06','c1',180,'expense','晚餐'],['2026-05-06','ct1',8188,'expense','換日幣4萬 沖繩用'],
    ['2026-05-07','c1',125,'expense','早午餐'],
    ['2026-05-08','c1',30,'expense','早餐'],['2026-05-08','c1',190,'expense','午餐'],['2026-05-08','i1',52191,'income','4月薪資'],
    ['2026-05-09','c1',2171,'expense','母親節吃飯'],
    ['2026-05-10','ct2',8007,'expense','114年房屋稅'],['2026-05-10','c2',120,'expense','洗車'],['2026-05-10','cd2',214,'expense','菸+飲料'],
    ['2026-05-11','c1',137,'expense','午餐'],['2026-05-11','c1',175,'expense','晚餐'],
    ['2026-05-12','c1',139,'expense','午餐'],
    ['2026-05-13','c1',105,'expense','午餐'],
    ['2026-05-14','c1',150,'expense','午餐'],['2026-05-14','c1',140,'expense','炸雞'],
    ['2026-05-15','c1',130,'expense','午餐'],['2026-05-15','c2',140,'expense','停車費'],
    ['2026-05-16','c1',115,'expense','早餐'],['2026-05-16','cd1',175,'expense','飲料'],['2026-05-16','c1',161,'expense','麵包'],['2026-05-16','cd1',2000,'expense','星巴克儲值'],['2026-05-16','ct1',22776,'expense','沖繩機票*2張'],
    ['2026-05-17','c2',560,'expense','停車費'],
    ['2026-05-18','c1',115,'expense','午餐'],
    ['2026-05-19','c1',100,'expense','早餐'],['2026-05-19','c1',170,'expense','午餐'],
    ['2026-05-20','c1',170,'expense','午餐'],
    ['2026-05-21','c1',54,'expense','點心'],
    ['2026-05-22','c1',60,'expense','早餐'],['2026-05-22','c1',84,'expense','午餐'],['2026-05-22','cd1',130,'expense','飲料'],
    ['2026-05-23','cd1',135,'expense','飲料'],['2026-05-23','c9',300,'expense','虎爺廟拜拜'],['2026-05-23','c3',330,'expense','手機保護貼'],['2026-05-23','ct1',6776,'expense','沖繩住宿'],
    ['2026-05-25','c1',63,'expense','早餐'],['2026-05-25','c1',108,'expense','午餐'],
    ['2026-05-26','c1',65,'expense','早餐'],['2026-05-26','c1',214,'expense','晚餐'],
    ['2026-05-27','c1',70,'expense','早餐'],['2026-05-27','c1',126,'expense','午餐'],['2026-05-27','c1',155,'expense','晚餐'],
    ['2026-05-28','c1',30,'expense','早餐'],['2026-05-28','c1',133,'expense','午餐'],['2026-05-28','i3',26054,'income','賣股票'],
    ['2026-05-29','c1',80,'expense','早餐'],['2026-05-29','c1',150,'expense','午餐'],
    ['2026-05-30','cd2',180,'expense','菸+水'],['2026-05-30','c1',295,'expense','晚餐'],
    ['2026-05-31','cd1',50,'expense','飲料'],['2026-05-31','c3',4589,'expense','洗車用品'],['2026-05-31','c7',623,'expense','電費'],
    // ── 6 月 ──
    ['2026-06-01','c2',3000,'expense','機車分期(20/24)'],
    ['2026-06-01','cd3',479,'expense','Youtube訂閱'],
    ['2026-06-01','cd3',380,'expense','Netflix'],
    ['2026-06-01','c3',6333,'expense','電競筆電(6/6) 最後一期'],
    ['2026-06-01','cd2',150,'expense','菸'],
    ['2026-06-01','c1',81,'expense','午餐'],
    ['2026-06-01','cd3',628,'expense','訂閱 Claude Code'],
    ['2026-06-02','c1',75,'expense','早餐'],
    ['2026-06-02','c1',94,'expense','午餐'],
    ['2026-06-02','cd1',50,'expense','飲料'],
    ['2026-06-02','cd2',1940,'expense','免稅菸*2條'],
    ['2026-06-03','cd1',70,'expense','飲料'],
    ['2026-06-03','c1',140,'expense','午餐'],
    ['2026-06-03','c7',147,'expense','水費'],
    ['2026-06-03','i5',500,'income','發票中獎'],
  ];
  const txs = raw.map((r,i)=>({id:'imp'+String(i).padStart(4,'0'),date:r[0],categoryId:r[1],amount:r[2],type:r[3],note:r[4]}));
  localStorage.setItem('fin_cats', JSON.stringify(cats));
  localStorage.setItem('fin_tx',   JSON.stringify(txs));
  localStorage.setItem('fin_budgets', JSON.stringify({}));
  localStorage.setItem('fin_imported_2026_v4', '1');
}
autoImport();

// ── 預設分類 ─────────────────────────────────────────────
const DEFAULT_CATEGORIES = [
  { id:'c1', type:'expense', name:'餐飲',   color:'#f97316', icon:'🍔' },
  { id:'c2', type:'expense', name:'交通',   color:'#3b82f6', icon:'🚌' },
  { id:'c3', type:'expense', name:'購物',   color:'#ec4899', icon:'🛍️' },
  { id:'c4', type:'expense', name:'娛樂',   color:'#8b5cf6', icon:'🎮' },
  { id:'c5', type:'expense', name:'醫療',   color:'#ef4444', icon:'💊' },
  { id:'c6', type:'expense', name:'住房',   color:'#6b7280', icon:'🏠' },
  { id:'c7', type:'expense', name:'水電',   color:'#14b8a6', icon:'💡' },
  { id:'c8', type:'expense', name:'教育',   color:'#f59e0b', icon:'📚' },
  { id:'c9', type:'expense', name:'其他支出',color:'#94a3b8',icon:'📦' },
  { id:'i1', type:'income',  name:'薪資',   color:'#22c55e', icon:'💼' },
  { id:'i2', type:'income',  name:'獎金',   color:'#84cc16', icon:'🎁' },
  { id:'i3', type:'income',  name:'投資',   color:'#06b6d4', icon:'📈' },
  { id:'i4', type:'income',  name:'副業',   color:'#a78bfa', icon:'💻' },
  { id:'i5', type:'income',  name:'其他收入',color:'#94a3b8',icon:'💰' },
];

// ── LocalStorage 存取 ─────────────────────────────────────
function load(k, def) { try { return JSON.parse(localStorage.getItem(k)) ?? def; } catch { return def; } }
function save(k, v)   { localStorage.setItem(k, JSON.stringify(v)); }

let transactions = load('fin_tx', []);
let categories   = load('fin_cats', DEFAULT_CATEGORIES);
let budgets      = load('fin_budgets', {});

function persist() {
  save('fin_tx', transactions);
  save('fin_cats', categories);
  save('fin_budgets', budgets);
  localStorage.setItem('fin_last_modified', Date.now());
  cloudSave();
}

function persistStock() {
  save('fin_stock_tx', stockTxs);
  save('fin_dividends', dividends);
  save('fin_stock_prices', stockPrices);
  if (stockDividends) save('fin_stock_dividends_v3', stockDividends);
  localStorage.setItem('fin_last_modified', Date.now());
  cloudSave();
}

function setSyncStatus(status) {
  const dot   = document.getElementById('sync-dot');
  const label = document.getElementById('sync-label');
  if (!dot || !label) return;
  const map = {
    syncing: { color:'#f59e0b', text:'同步中…' },
    ok:      { color:'#22c55e', text:'已同步 ✓' },
    offline: { color:'#94a3b8', text:'離線模式' },
    error:   { color:'#ef4444', text:'同步失敗' },
  };
  const s = map[status] || map.offline;
  dot.style.background = s.color;
  label.textContent    = s.text;
}

let cloudLoaded = false;

function cloudSave(force = false) {
  if (!window.cloudSync) return Promise.resolve();
  try { if (!firebase.auth().currentUser) return Promise.resolve(); } catch(e) { return Promise.resolve(); }
  if (!force && !cloudLoaded) return Promise.resolve();
  setSyncStatus('syncing');
  const _recurring          = typeof recurring          !== 'undefined' ? recurring          : [];
  const _fxHoldings         = typeof fxHoldings         !== 'undefined' ? fxHoldings         : [];
  const _fxTxs              = typeof fxTxs              !== 'undefined' ? fxTxs              : [];
  const _fxRates            = typeof fxRates            !== 'undefined' ? fxRates            : {};
  const _fxUpdated          = typeof fxUpdated          !== 'undefined' ? fxUpdated          : null;
  const _dripRecords        = typeof dripRecords        !== 'undefined' ? dripRecords        : [];
  const _upcomingDivSchedule= typeof upcomingDivSchedule!== 'undefined' ? upcomingDivSchedule: [];
  return Promise.all([
    window.cloudSync.save('transactions',        transactions),
    window.cloudSync.save('categories',          categories),
    window.cloudSync.save('budgets',             budgets),
    window.cloudSync.save('stockTxs',            stockTxs),
    window.cloudSync.save('dividends',           dividends),
    window.cloudSync.save('stockPrices',         stockPrices),
    window.cloudSync.save('recurring',           _recurring),
    window.cloudSync.save('fxHoldings',          _fxHoldings),
    window.cloudSync.save('fxTxs',               _fxTxs),
    window.cloudSync.save('fxRates',             _fxRates),
    window.cloudSync.save('fxUpdated',           _fxUpdated),
    window.cloudSync.save('dripRecords',         _dripRecords),
    window.cloudSync.save('upcomingDivSchedule', _upcomingDivSchedule),
    window.cloudSync.save('pricesUpdated',       load('fin_prices_updated', null)),
    window.cloudSync.save('_meta', { lastModified: Date.now() }),
  ]).then(() => setSyncStatus('ok'))
    .catch(e => { console.error('[cloudSave]', e); setSyncStatus('error'); showToast('雲端儲存失敗：' + e.message, 8000); });
}

async function cloudLoad() {
  if (!window.cloudSync) { setSyncStatus('offline'); return; }
  setSyncStatus('syncing');
  try {
    const data = await window.cloudSync.loadAll();
    cloudLoaded = true;
    if (!data || !data.transactions) {
      // 雲端無資料 → 把本地資料推上去
      if (transactions.length > 0) { await cloudSave(); }
      else { setSyncStatus('offline'); }
      return;
    }

    // 覆蓋前先備份本機資料（內容不同時才備份，保留最近 3 份）
    if (JSON.stringify(transactions) !== JSON.stringify(data.transactions)) {
      try {
        const backups = load('fin_backups', []);
        backups.push({ at: new Date().toISOString(), data: collectLocalData() });
        save('fin_backups', backups.slice(-3));
      } catch(e) { console.warn('[backup]', e.message); }
    }

    // 雲端有資料 → 以雲端為主
    transactions        = data.transactions              || transactions;
    categories          = data.categories                || categories;
    budgets             = data.budgets                   || budgets;
    stockTxs            = data.stockTxs                  || stockTxs;
    dividends           = data.dividends                 || dividends;
    stockPrices         = data.stockPrices               || stockPrices;
    recurring           = data.recurring                 || recurring;
    fxHoldings          = data.fxHoldings                || fxHoldings;
    fxTxs               = data.fxTxs                     || fxTxs;
    fxRates             = data.fxRates                   || fxRates;
    fxUpdated           = data.fxUpdated                 || fxUpdated;
    dripRecords         = data.dripRecords               || dripRecords;
    upcomingDivSchedule = data.upcomingDivSchedule       || upcomingDivSchedule;
    save('fin_tx',                    transactions);
    save('fin_cats',                  categories);
    save('fin_budgets',               budgets);
    save('fin_stock_tx',              stockTxs);
    save('fin_dividends',             dividends);
    save('fin_stock_prices',          stockPrices);
    save('fin_recurring',             recurring);
    save('fin_fx_v2',                 fxHoldings);
    save('fin_fx_tx',                 fxTxs);
    save('fin_fx_rates',              fxRates);
    if (fxUpdated) save('fin_fx_updated', fxUpdated);
    save('fin_drip',                  dripRecords);
    save('fin_upcoming_divs_v2',      upcomingDivSchedule);
    if (data.pricesUpdated && data.pricesUpdated > (load('fin_prices_updated', '') || '')) {
      save('fin_prices_updated', data.pricesUpdated);
    }
    // 雲端的股價與配息提醒可能是舊的：重新套用 prices.js 並重算提醒（保留已記錄狀態）
    applyExternalPrices();
    initUpcomingDivSchedule();
    setSyncStatus('ok');
    renderAll();
    if (typeof renderFx                === 'function') renderFx();
    if (typeof renderDrip              === 'function') renderDrip();
    if (typeof renderUpcomingDividends === 'function') renderUpcomingDividends();
  } catch(e) {
    console.error('[cloudLoad]', e);
    setSyncStatus('error');
    showToast('雲端讀取失敗：' + e.message + '（為保護資料，本次不會上傳）', 8000);
  } finally {
    autoRefreshPricesIfStale();
  }
}

function collectLocalData() {
  const out = {};
  for (let i = 0; i < localStorage.length; i++) {
    const k = localStorage.key(i);
    if (k.startsWith('fin_') && k !== 'fin_backups') out[k] = localStorage.getItem(k);
  }
  return out;
}

function exportBackup() {
  const blob = new Blob([JSON.stringify({ at: new Date().toISOString(), data: collectLocalData() })], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `finance-backup-${today()}.json`;
  a.click();
  URL.revokeObjectURL(a.href);
}

function importBackup(input) {
  const file = input.files[0];
  input.value = '';
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const obj = JSON.parse(reader.result);
      if (!obj.data || !obj.data.fin_tx) throw new Error('不是有效的備份檔');
      if (!confirm(`用備份檔（${obj.at || '未知時間'}）覆蓋這台裝置的資料？`)) return;
      Object.entries(obj.data).forEach(([k, v]) => localStorage.setItem(k, v));
      alert('已還原，頁面將重新載入。還原後請按「⬆上傳」把資料同步到雲端。');
      location.reload();
    } catch(e) { alert('還原失敗：' + e.message); }
  };
  reader.readAsText(file);
}

async function forceCloudPush() {
  if (!confirm('用「這台裝置」的資料覆蓋雲端？其他裝置的較新資料將被取代。')) return;
  await cloudSave(true);
  if (document.getElementById('sync-label').textContent.includes('✓')) showToast('已上傳到雲端');
}

async function forceCloudPull() {
  if (!confirm('用「雲端」的資料覆蓋這台裝置？這台未上傳的資料將消失。')) return;
  await cloudLoad();
  showToast('已從雲端載入');
}

// ── Toast 通知 ───────────────────────────────────────────
function showToast(msg, duration = 3500) {
  let el = document.getElementById('app-toast');
  if (!el) {
    el = document.createElement('div');
    el.id = 'app-toast';
    document.body.appendChild(el);
  }
  el.textContent = msg;
  el.classList.add('toast-show');
  clearTimeout(el._timer);
  el._timer = setTimeout(() => el.classList.remove('toast-show'), duration);
}

// ── 工具 ─────────────────────────────────────────────────
const uid   = () => Date.now().toString(36) + Math.random().toString(36).slice(2);
const fmt   = n  => '$' + Number(n).toLocaleString('zh-TW');
const today = () => new Date().toISOString().slice(0,10);
const mStr  = d  => d.toISOString().slice(0,7);
const mAdd  = (s, d) => { const dt = new Date(s+'-01'); dt.setMonth(dt.getMonth()+d); return mStr(dt); };
const mLabel= s  => { const [y,m]=s.split('-'); return `${y} 年 ${+m} 月`; };
const getCat= id => categories.find(c=>c.id===id) || {name:'未分類',color:'#94a3b8',icon:'❓'};
const esc   = s  => s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const fmtN  = n  => Number(n).toLocaleString('zh-TW'); // 無 $ 號純數字格式
const pnlClass = n => n > 0 ? 'pnl-pos' : n < 0 ? 'pnl-neg' : 'pnl-zero';
const pnlSign  = n => n > 0 ? '+' : '';
const txOfMonth = m => transactions.filter(t=>t.date.startsWith(m));
const sum   = (txs, type) => txs.filter(t=>t.type===type).reduce((a,t)=>a+t.amount,0);
const groupByCat = txs => {
  const m = {};
  txs.forEach(t=>{ m[t.categoryId] = (m[t.categoryId]||0) + t.amount; });
  return Object.entries(m).map(([id,total])=>({id,total})).sort((a,b)=>b.total-a.total);
};

// ── 狀態 ─────────────────────────────────────────────────
// ── 股票資料存取 ─────────────────────────────────────────
let stockTxs       = load('fin_stock_tx', []);          // 買賣記錄
let dividends      = load('fin_dividends', []);          // 股息記錄
let stockPrices    = load('fin_stock_prices', {});       // { code: currentPrice }
let stockDividends = load('fin_stock_dividends_v3', null);  // 配息資訊（v2 修正 00918 為季配 $0.62）

// 從 prices.js 自動載入最新股價與預設配息資料
function applyExternalPrices() {
  if (!window.STOCK_PRICES) return;
  // prices.js 與「手動更新股價」比時間，誰新用誰（避免舊的 prices.js 蓋掉剛更新的股價）
  if (!window.PRICES_FILE_UPDATED) window.PRICES_FILE_UPDATED = window.PRICES_UPDATED || '';
  const manualUpdated = load('fin_prices_updated', null);
  const fileIsNewer = !manualUpdated || window.PRICES_FILE_UPDATED >= manualUpdated;
  if (fileIsNewer) {
    Object.entries(window.STOCK_PRICES).forEach(([code, price]) => {
      stockPrices[code] = price;
    });
  }
  // prices.js 的 lastDiv 永遠覆蓋 localStorage 舊值（prices.js 由排程維護，最新）
  if (window.STOCK_DIVIDENDS) {
    if (!stockDividends) stockDividends = {};
    Object.entries(window.STOCK_DIVIDENDS).forEach(([code, data]) => {
      if (!stockDividends[code]) {
        stockDividends[code] = { ...data };
      } else {
        stockDividends[code].lastDiv = data.lastDiv;
      }
    });
  }
  window.PRICES_UPDATED = fileIsNewer ? window.PRICES_FILE_UPDATED : manualUpdated;
  persistStock();
}

function autoImportStocks() {
  if (stockTxs.length > 0) return; // 已有資料就不重複匯入
  stockTxs = [
    {id:'s001',type:'buy',code:'0050',  name:'元大台灣50',      shares:4000,price:44.71, fee:0,date:'2025-01-01',note:'元大帳戶'},
    {id:'s002',type:'buy',code:'0056',  name:'元大高股息',       shares:3270,price:35.87, fee:0,date:'2025-01-01',note:'元大帳戶'},
    {id:'s003',type:'buy',code:'00918', name:'大華優利高填息30',  shares:4300,price:22.88, fee:0,date:'2025-01-01',note:'元大帳戶'},
    {id:'s004',type:'buy',code:'006208',name:'富邦台50',         shares:4,   price:244.5, fee:0,date:'2025-01-01',note:'國泰帳戶'},
    {id:'s005',type:'buy',code:'00878', name:'國泰永續高股息',    shares:1200,price:22.28, fee:0,date:'2025-01-01',note:'國泰帳戶'},
    {id:'s006',type:'buy',code:'009816',name:'凱基台灣TOP50',    shares:5000,price:10.00, fee:0,date:'2026-02-10',note:'國泰帳戶'},
  ];
  stockPrices = {'0050':107.60,'0056':53.80,'00918':31.73,'006208':249,'00878':33.92,'009816':15.72};
  persistStock();
}
autoImportStocks();
applyExternalPrices();

// 計算持倉：回傳 { code: { name, shares, totalCost, avgCost } }
// DRIP（股息再投入）的股數計入持倉，但不計入成本（視為免費股，均價因此攤薄）
function calcHoldings() {
  const h = {};
  stockTxs.forEach(t => {
    if (!h[t.code]) h[t.code] = { name: t.name, shares: 0, totalCost: 0 };
    if (t.type === 'buy') {
      h[t.code].shares    += t.shares;
      h[t.code].totalCost += t.shares * t.price + (t.fee || 0);
    } else if (t.type === 'reinvest') {
      h[t.code].shares    += t.shares; // 股數增加，成本不增加（配息本為持倉的一部分）
    } else if (t.type === 'sell') {
      const avgC = h[t.code].shares > 0 ? h[t.code].totalCost / h[t.code].shares : 0;
      h[t.code].totalCost -= avgC * t.shares;
      h[t.code].shares    -= t.shares;
    }
  });
  // 移除已清倉
  Object.keys(h).forEach(k => { if (h[k].shares <= 0) delete h[k]; });
  return h;
}

// 計算每支股票的歷史現金投入（只算 buy，不含 DRIP reinvest）
// 分母永遠固定，不受賣出或 DRIP 影響，用於本金回收率計算
function calcHistoricalInvested() {
  const inv = {};
  stockTxs.forEach(t => {
    if (t.type === 'buy') {
      inv[t.code] = (inv[t.code] || 0) + t.shares * t.price + (t.fee || 0);
    }
  });
  return inv;
}

// 計算持倉（會計成本法）：reinvest 與 buy 同等對待（成本增加）
// 用於 DRIP 效益分析，比較兩種算法的差異
function calcHoldingsMethodA() {
  const h = {};
  stockTxs.forEach(t => {
    if (!h[t.code]) h[t.code] = { name: t.name, shares: 0, totalCost: 0 };
    if (t.type === 'buy' || t.type === 'reinvest') {
      h[t.code].shares    += t.shares;
      h[t.code].totalCost += t.shares * t.price + (t.fee || 0);
    } else if (t.type === 'sell') {
      const avgC = h[t.code].shares > 0 ? h[t.code].totalCost / h[t.code].shares : 0;
      h[t.code].totalCost -= avgC * t.shares;
      h[t.code].shares    -= t.shares;
    }
  });
  Object.keys(h).forEach(k => { if (h[k].shares <= 0) delete h[k]; });
  return h;
}

// 計算已實現損益
// DRIP 股數計入持倉（攤薄均價），但不計入成本，與 calcHoldings 邏輯一致
function calcRealizedPnl() {
  const avgCostTrack = {}; // 追蹤每支股票平均成本
  const realized = [];
  stockTxs.forEach(t => {
    if (!avgCostTrack[t.code]) avgCostTrack[t.code] = { shares: 0, totalCost: 0 };
    const ac = avgCostTrack[t.code];
    if (t.type === 'buy') {
      ac.totalCost += t.shares * t.price + (t.fee || 0);
      ac.shares    += t.shares;
    } else if (t.type === 'reinvest') {
      ac.shares    += t.shares; // 只加股數，不加成本
    } else if (t.type === 'sell') {
      const avgC = ac.shares > 0 ? ac.totalCost / ac.shares : 0;
      const pnl  = (t.price - avgC) * t.shares - (t.fee || 0);
      realized.push({ date: t.date, code: t.code, name: t.name, shares: t.shares, sellPrice: t.price, avgCost: avgC, pnl, fee: t.fee || 0 });
      ac.totalCost -= avgC * t.shares;
      ac.shares    -= t.shares;
    }
  });
  return realized;
}

let curMonth   = mStr(new Date());
let curYear    = new Date().getFullYear();
let addType    = 'expense';
let editingId  = null;
let catMeta    = {};
let currentPage = 'home';
const charts   = {};

// ── 頁面切換 ─────────────────────────────────────────────
function showPage(page) {
  currentPage = page;
  document.querySelectorAll('.page').forEach(p => p.classList.add('hidden'));
  document.getElementById('page-' + page).classList.remove('hidden');
  document.querySelectorAll('.nav-item').forEach(b =>
    b.classList.toggle('active', b.dataset.page === page));
  // 切換到新頁面時重新渲染（確保圖表在可見狀態下正確繪製）
  if (page === 'home')     { renderStats(); renderHealth(); renderCharts(); }
  if (page === 'ledger')   { renderTable(); }
  if (page === 'invest')   { renderInvest(); }
  if (page === 'analysis') { renderCompare(); renderAnnual(); }
  if (page === 'settings') { renderRecurring(); renderCats(); }
}

function destroyChart(id) { if(charts[id]){ charts[id].destroy(); delete charts[id]; } }

// ── 年度總覽 ──────────────────────────────────────────────
function renderAnnual() {
  document.getElementById('year-label').textContent = curYear + ' 年';
  const txs     = transactions.filter(t => t.date.startsWith(String(curYear)));
  const income  = sum(txs, 'income');
  const expense = sum(txs, 'expense');
  const balance = income - expense;

  document.getElementById('yr-income').textContent  = fmt(income);
  document.getElementById('yr-expense').textContent = fmt(expense);
  document.getElementById('yr-count').textContent   = txs.length + ' 筆';
  const balEl = document.getElementById('yr-balance');
  balEl.textContent  = fmt(balance);
  balEl.style.color  = balance >= 0 ? 'var(--balance-fg)' : 'var(--expense-fg)';

  // 月份趨勢圖
  const months = Array.from({length:12}, (_,i) => String(curYear)+'-'+String(i+1).padStart(2,'0'));
  const mLabels = ['1月','2月','3月','4月','5月','6月','7月','8月','9月','10月','11月','12月'];
  const mInc = months.map(m => sum(txs.filter(t=>t.date.startsWith(m)),'income'));
  const mExp = months.map(m => sum(txs.filter(t=>t.date.startsWith(m)),'expense'));

  destroyChart('annual-trend');
  charts['annual-trend'] = new Chart(document.getElementById('chart-annual-trend'), {
    type: 'line',
    data: {
      labels: mLabels,
      datasets: [
        { label:'收入', data: mInc, borderColor:'#22c55e', backgroundColor:'#22c55e22', tension:.35, fill:true, pointRadius:4, pointHoverRadius:6 },
        { label:'支出', data: mExp, borderColor:'#ef4444', backgroundColor:'#ef444422', tension:.35, fill:true, pointRadius:4, pointHoverRadius:6 },
      ]
    },
    options: {
      responsive:true, maintainAspectRatio:false,
      plugins:{ legend:{ labels:{ font:{size:12}, padding:12, boxWidth:14 }} },
      scales:{
        y:{ beginAtZero:true, ticks:{ callback:v=>'$'+v.toLocaleString(), font:{size:11} } },
        x:{ ticks:{ font:{size:11} } }
      },
      interaction:{ mode:'index', intersect:false },
    }
  });

  // 收入明細
  renderAnnualCatList('annual-income-list', txs, 'income', income);
  // 支出明細
  renderAnnualCatList('annual-expense-list', txs, 'expense', expense);
  // 薪資獎金明細
  renderSalaryTable();
}

function renderSalaryTable() {
  const months  = Array.from({length:12}, (_,i) => String(curYear)+'-'+String(i+1).padStart(2,'0'));
  const mLabels = ['1月','2月','3月','4月','5月','6月','7月','8月','9月','10月','11月','12月'];

  const getAmt = (m, catId) =>
    transactions.filter(t => t.date.startsWith(m) && t.categoryId === catId)
                .reduce((s, t) => s + t.amount, 0);

  const salaryArr = months.map(m => getAmt(m, 'i1'));
  const bonusArr  = months.map(m => getAmt(m, 'i2'));
  const totalSalary = salaryArr.reduce((a, b) => a + b, 0);
  const totalBonus  = bonusArr.reduce((a, b) => a + b, 0);

  // 統計卡
  document.getElementById('yr-salary').textContent       = fmt(totalSalary);
  document.getElementById('yr-bonus').textContent        = fmt(totalBonus);
  document.getElementById('yr-salary-total').textContent = fmt(totalSalary + totalBonus);

  // 長條圖（堆疊）
  destroyChart('salary-bonus');
  charts['salary-bonus'] = new Chart(document.getElementById('chart-salary-bonus'), {
    type: 'bar',
    data: {
      labels: mLabels,
      datasets: [
        { label:'薪資', data: salaryArr, backgroundColor:'#86efac', borderRadius:3 },
        { label:'獎金', data: bonusArr,  backgroundColor:'#fcd34d', borderRadius:3 },
      ]
    },
    options: {
      responsive: true, maintainAspectRatio: false,
      plugins: { legend: { labels: { font:{size:11}, padding:8, boxWidth:12 } } },
      scales: {
        x: { stacked: true, ticks:{ font:{size:10} } },
        y: { stacked: true, beginAtZero: true, ticks:{ callback: v => '$' + v.toLocaleString(), font:{size:10} } },
      },
      interaction: { mode:'index', intersect:false },
    }
  });

  // 月份表格（只顯示有資料的月份）
  const tableRows = months.map((m, i) => {
    const salary = salaryArr[i];
    const bonus  = bonusArr[i];
    if (!salary && !bonus) return '';
    const total = salary + bonus;
    return `<div class="salary-row">
      <span>${mLabels[i]}</span>
      <span class="salary-col income">${salary ? fmt(salary) : '—'}</span>
      <span class="salary-col bonus">${bonus  ? fmt(bonus)  : '—'}</span>
      <span class="salary-col total">${fmt(total)}</span>
    </div>`;
  }).join('');

  document.getElementById('salary-table').innerHTML =
    `<div class="salary-row salary-header">
      <span>月份</span><span>💼 薪資</span><span>🎁 獎金</span><span>合計</span>
    </div>
    ${tableRows || '<div style="color:var(--text3);font-size:13px;padding:12px 0">本年度無薪資獎金記錄</div>'}
    <div class="salary-row salary-footer">
      <span>年度合計</span>
      <span class="salary-col income">${fmt(totalSalary)}</span>
      <span class="salary-col bonus">${fmt(totalBonus)}</span>
      <span class="salary-col total">${fmt(totalSalary + totalBonus)}</span>
    </div>`;
}

function renderAnnualCatList(elId, txs, type, grandTotal) {
  const el   = document.getElementById(elId);
  const rows = groupByCat(txs.filter(t=>t.type===type));
  if (!rows.length) { el.innerHTML = '<div style="color:var(--text3);font-size:13px;padding:8px 0">無記錄</div>'; return; }

  const isIncome = type === 'income';
  const color    = isIncome ? 'var(--income-fg)' : 'var(--expense-fg)';

  el.innerHTML = rows.map(r => {
    const cat  = getCat(r.id);
    const pct  = grandTotal ? Math.round(r.total / grandTotal * 100) : 0;
    return `<div class="annual-row">
      <div class="annual-dot" style="background:${cat.color}"></div>
      <div class="annual-name">${cat.icon} ${cat.name}</div>
      <div class="annual-bar-wrap">
        <div class="annual-bar-bg">
          <div class="annual-bar-fill" style="width:${pct}%;background:${cat.color}"></div>
        </div>
      </div>
      <div class="annual-amount" style="color:${cat.color}">${fmt(r.total)}</div>
      <div class="annual-pct">${pct}%</div>
    </div>`;
  }).join('') +
  `<div class="annual-total-row">
    <span>合計</span>
    <span style="color:${color}">${fmt(grandTotal)}</span>
  </div>`;
}

// ── 渲染 ─────────────────────────────────────────────────
function renderAll() {
  renderStats();
  renderHealth();
  if (currentPage === 'home')     renderCharts();
  if (currentPage === 'ledger')   renderTable();
  if (currentPage === 'invest')   renderInvest();
  if (currentPage === 'analysis') { renderCompare(); renderAnnual(); }
  if (currentPage === 'settings') { renderRecurring(); renderCats(); }
}

// ── 財務健康指標 ──────────────────────────────────────────
function renderHealth() {
  const txs     = txOfMonth(curMonth);
  const income  = sum(txs, 'income');
  const expense = sum(txs, 'expense');
  if (!income && !expense) { document.getElementById('health-row').innerHTML = ''; return; }

  const badges = [];

  // 儲蓄率
  if (income > 0) {
    const rate = Math.round((income - expense) / income * 100);
    const cls  = rate >= 20 ? 'hb-green' : rate >= 10 ? 'hb-yellow' : 'hb-red';
    badges.push(`<div class="health-badge ${cls}">💰 儲蓄率 ${rate}%</div>`);
  }

  // 餐飲佔比
  const foodAmt = txs.filter(t=>t.type==='expense'&&t.categoryId==='c1').reduce((s,t)=>s+t.amount,0);
  if (expense > 0) {
    const pct = Math.round(foodAmt / expense * 100);
    const cls = pct <= 30 ? 'hb-green' : pct <= 45 ? 'hb-yellow' : 'hb-red';
    badges.push(`<div class="health-badge ${cls}">🍽️ 餐飲佔支出 ${pct}%</div>`);
  }

  // 娛樂+菸佔比
  const funAmt = txs.filter(t=>t.type==='expense'&&['c4','cd2'].includes(t.categoryId)).reduce((s,t)=>s+t.amount,0);
  if (expense > 0 && funAmt > 0) {
    const pct = Math.round(funAmt / expense * 100);
    const cls = pct <= 10 ? 'hb-green' : pct <= 20 ? 'hb-yellow' : 'hb-red';
    badges.push(`<div class="health-badge ${cls}">🎮 娛樂+菸 ${pct}%</div>`);
  }

  // 與上月比較
  const prevMonth = mAdd(curMonth, -1);
  const prevExp   = sum(txOfMonth(prevMonth), 'expense');
  if (prevExp > 0 && expense > 0) {
    const diff = Math.round((expense - prevExp) / prevExp * 100);
    const cls  = diff <= 0 ? 'hb-green' : diff <= 10 ? 'hb-yellow' : 'hb-red';
    const sign = diff > 0 ? '▲' : '▼';
    badges.push(`<div class="health-badge ${cls}">${sign} 比上月支出${diff > 0 ? '多' : '少'} ${Math.abs(diff)}%</div>`);
  }

  // 結餘狀態
  const bal = income - expense;
  if (income > 0) {
    badges.push(`<div class="health-badge ${bal >= 0 ? 'hb-blue' : 'hb-red'}">${bal >= 0 ? '✅ 本月正結餘' : '⚠️ 本月負結餘'}</div>`);
  }

  document.getElementById('health-row').innerHTML = badges.join('');
}

// ── 月份比較 ──────────────────────────────────────────────
function renderCompare() {
  const ma = document.getElementById('cmp-month-a').value;
  const mb = document.getElementById('cmp-month-b').value;
  if (!ma || !mb) return;

  function colHTML(month) {
    const txs    = txOfMonth(month);
    const income = sum(txs, 'income');
    const exp    = sum(txs, 'expense');
    const bal    = income - exp;
    const expCats= groupByCat(txs.filter(t=>t.type==='expense')).slice(0,6);
    return `<div class="compare-col">
      <div class="compare-col-title">${mLabel(month)}</div>
      <div class="compare-stat"><span>收入</span><span style="color:var(--income-fg);font-weight:700">${fmt(income)}</span></div>
      <div class="compare-stat"><span>支出</span><span style="color:var(--expense-fg);font-weight:700">${fmt(exp)}</span></div>
      <div class="compare-stat"><span>結餘</span><span style="color:${bal>=0?'var(--balance-fg)':'var(--expense-fg)'};font-weight:700">${fmt(bal)}</span></div>
      <div style="margin-top:10px;font-size:11px;color:var(--text3);font-weight:700;text-transform:uppercase;letter-spacing:.5px;margin-bottom:6px">支出分類</div>
      ${expCats.map(r=>{
        const cat=getCat(r.id);
        return `<div class="compare-stat">
          <span>${cat.icon} ${cat.name}</span>
          <span style="font-weight:600;color:${cat.color}">${fmt(r.total)}</span>
        </div>`;
      }).join('')}
    </div>`;
  }
  document.getElementById('compare-grid').innerHTML = colHTML(ma) + colHTML(mb);
}

// ── 固定費用（重複記帳） ──────────────────────────────────
let recurring = load('fin_recurring', [
  {id:'rc1', name:'機車分期',        categoryId:'c2',  amount:3000},
  {id:'rc2', name:'Youtube訂閱',     categoryId:'cd3', amount:479},
  {id:'rc3', name:'Netflix',         categoryId:'cd3', amount:380},
  {id:'rc4', name:'訂閱 Claude Code',categoryId:'cd3', amount:628},
]);
let rcMeta = {};

function renderRecurring() {
  const el = document.getElementById('recurring-list');
  el.innerHTML = recurring.length ? recurring.map(r => {
    const cat = getCat(r.categoryId);
    return `<div class="recurring-row">
      <div class="recurring-name">${cat.icon} ${esc(r.name)}</div>
      <div style="font-size:12px;color:var(--text2)">${cat.name}</div>
      <div class="recurring-amount">-${fmt(r.amount)}</div>
      <button class="icon-btn" onclick="deleteRecurring('${r.id}')">🗑️</button>
    </div>`;
  }).join('') : '<div class="empty-state" style="padding:16px">尚無固定費用，點「＋ 新增固定費用」新增</div>';

  // 檢查本月是否已匯入
  const flag = 'fin_rec_imported_' + curMonth;
  const imported = localStorage.getItem(flag);
  document.getElementById('recurring-imported-tag').classList.toggle('hidden', !imported);
  document.getElementById('btn-import-recurring').disabled = !!imported;
}

function deleteRecurring(id) {
  if (!confirm('確定刪除此固定費用？')) return;
  recurring = recurring.filter(r => r.id !== id);
  save('fin_recurring', recurring);
  renderRecurring();
}

function openAddRecurring() {
  rcMeta = { editId: null };
  document.getElementById('recurring-modal-title').textContent = '新增固定費用';
  document.getElementById('rc-name').value   = '';
  document.getElementById('rc-amount').value = '';
  populateCatSelect('rc-cat', 'expense');
  document.getElementById('recurring-overlay').classList.remove('hidden');
}

function importRecurring() {
  const flag = 'fin_rec_imported_' + curMonth;
  if (localStorage.getItem(flag)) { alert('本月已匯入過了！'); return; }
  const d = today();
  recurring.forEach(r => {
    transactions.push({ id: uid(), type: 'expense', amount: r.amount, categoryId: r.categoryId, date: d, note: r.name });
  });
  persist();
  localStorage.setItem(flag, '1');
  renderAll();
  alert(`✅ 已匯入 ${recurring.length} 筆固定費用！`);
}

// ── 每月提醒橫幅 ─────────────────────────────────────────
function checkMonthlyReminder() {
  const d = new Date();
  const day = d.getDate();
  if (day > 5) return; // 只在每月 1~5 號顯示
  const flagKey = 'fin_reminder_' + mStr(d);
  if (localStorage.getItem(flagKey)) return;
  const names = recurring.map(r => r.name).join('、');
  const el    = document.getElementById('reminder-banner');
  document.getElementById('reminder-text').innerHTML =
    `📌 <strong>月初提醒：</strong>固定費用尚未匯入（${names}），記得到「固定費用管理」點一鍵匯入！`;
  el.classList.remove('hidden');
  document.getElementById('reminder-close').onclick = () => {
    el.classList.add('hidden');
    localStorage.setItem(flagKey, '1');
  };
}

// ── 各股除息歷史模式（用於預估下次除息日）──────────────
const STOCK_DIV_PATTERNS = {
  '0050':   { name: '元大台灣50',        lastEx: '2026-07-21', lastPerShare: 0.60,  intervalDays: 182, payOffset: 20 },
  '0056':   { name: '元大高股息',         lastEx: '2026-10-22', lastPerShare: 1.72,  intervalDays: 91,  payOffset: 20 },
  '006208': { name: '富邦台50',           lastEx: '2026-11-17', lastPerShare: 3.88,  intervalDays: 241, payOffset: 24 },
  '00878':  { name: '國泰永續高股息',     lastEx: '2026-11-17', lastPerShare: 1.25,  intervalDays: 91,  payOffset: 24 },
  '009816': { name: '凱基台灣TOP50',      lastEx: null,         lastPerShare: null,  intervalDays: 91,  payOffset: 25 },
  '00918':  { name: '大華優利高填息30',   lastEx: '2026-09-18', lastPerShare: 1.55,  intervalDays: 91,  payOffset: 27 },
};

let upcomingDivSchedule = [];

function _fmtD(d) {
  return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
}

function buildScheduleFromPatterns() {
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const schedule = [];

  // 從 prices.js 讀取已確認的除息資料（由每月排程更新）
  const confirmedList = (window.UPCOMING_DIVIDENDS || []).filter(e => new Date(e.payDate) >= today);
  confirmedList.forEach(e => schedule.push({ ...e, confirmed: true }));

  // 已確認除息日的 Set（用於防止重複計算同一批次）
  const confirmedExKeys = new Set(confirmedList.map(e => `${e.code}_${e.exDate}`));

  // 對所有代號推算下一次未確認除息：
  // - 若有確認項目 → 以確認除息日為基礎推算「下下次」
  // - 若無確認項目 → 以 STOCK_DIV_PATTERNS.lastEx 推算「下次」
  Object.entries(STOCK_DIV_PATTERNS).forEach(([code, cfg]) => {
    if (!cfg.lastEx) return;
    const confirmedEntry = confirmedList.find(e => e.code === code);
    const baseEx = confirmedEntry ? confirmedEntry.exDate : cfg.lastEx;
    // 逐期往後推算：已除息但尚未發放的期別也保留（才能記錄配息），推到第一個尚未除息的期別為止
    const cursor = new Date(baseEx);
    for (let k = 0; k < 4; k++) {
      cursor.setDate(cursor.getDate() + cfg.intervalDays);
      const exD  = new Date(cursor);
      const payD = new Date(exD);
      payD.setDate(payD.getDate() + cfg.payOffset);
      const exStr = _fmtD(exD);
      if (payD >= today && !confirmedExKeys.has(`${code}_${exStr}`)) {
        schedule.push({ code, name: cfg.name, exDate: exStr, payDate: _fmtD(payD), perShare: cfg.lastPerShare, confirmed: false });
      }
      if (exD >= today) break;
    }
  });

  return schedule.sort((a, b) => a.exDate.localeCompare(b.exDate));
}

function initUpcomingDivSchedule() {
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const saved = load('fin_upcoming_divs_v2', null);
  const fresh = buildScheduleFromPatterns();

  // 從 localStorage 還原「已記錄」狀態（code+exDate 為 key，避免跨批次誤用）
  const recordedKeys = new Set();
  if (saved) saved.forEach(e => { if (e.recorded) recordedKeys.add(`${e.code}_${e.exDate}`); });

  // prices.js 確認項目永遠優先（自動蓋掉舊預估），同時保留 recorded 標記
  const confirmedCodes = new Set(fresh.filter(e => e.confirmed).map(e => e.code));
  const merged = [
    ...fresh.filter(e => e.confirmed).map(e => ({
      ...e,
      recorded: recordedKeys.has(`${e.code}_${e.exDate}`),
    })),
    ...fresh.filter(e => !e.confirmed).map(e => ({
      ...e,
      recorded: recordedKeys.has(`${e.code}_${e.exDate}`),
    })),
  ];
  merged.sort((a, b) => a.exDate.localeCompare(b.exDate));
  upcomingDivSchedule = merged;

  // 過濾掉配息日已過的項目
  upcomingDivSchedule = upcomingDivSchedule.filter(d => new Date(d.payDate) >= today);
  save('fin_upcoming_divs_v2', upcomingDivSchedule);
}

function renderUpcomingDividends() {
  const el = document.getElementById('upcoming-div-rows');
  if (!el) return;
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const holdings = calcHoldings();

  // 已記錄 + 股數未變 → 隱藏；已記錄 + 股數有變 → 重新顯示（更新提醒）
  const upcoming = upcomingDivSchedule.filter(d => {
    if (new Date(d.payDate) < today) return false;
    if (!d.recorded) return true;
    const currentShares = holdings[d.code] ? holdings[d.code].shares : 0;
    return d.recordedShares != null && currentShares !== d.recordedShares;
  });

  if (!upcoming.length) {
    el.innerHTML = '<div style="color:var(--text3);font-size:13px;padding:8px 0">近期無除息計畫</div>';
    return;
  }

  el.innerHTML =
    `<div class="div-sched-head">
      <span>股票</span><span>除息日</span><span>距今</span><span>配息日</span><span>每股</span><span>預計收益</span><span></span>
    </div>` +
    upcoming.map(d => {
      const exD = new Date(d.exDate); exD.setHours(0, 0, 0, 0);
      const daysToEx = Math.round((exD - today) / 86400000);
      const daysLabel = daysToEx > 0 ? `${daysToEx} 天後` : daysToEx === 0 ? '今天！' : '已除息';
      const urgent = daysToEx >= 0 && daysToEx <= 5;
      const h = holdings[d.code];
      const currentShares = h ? h.shares : 0;
      const estIncome = h && d.perShare ? Math.round(d.perShare * currentShares) : null;
      // 股數變動提醒
      const sharesChanged = d.recorded && d.recordedShares != null && currentShares !== d.recordedShares;
      const statusBadge = sharesChanged
        ? ` <span class="div-shares-changed-badge">⚠️ 股數變動 ${d.recordedShares}→${currentShares}</span>`
        : (d.confirmed
            ? ' <span class="div-confirmed-badge">✅ 已確認</span>'
            : ' <span class="div-est-badge">📊 預估 ±7天</span>');
      const btnLabel = sharesChanged ? '🔄 更新記錄' : '＋ 記錄配息';
      return `<div class="div-sched-row${urgent ? ' div-sched-urgent' : ''}${sharesChanged ? ' div-sched-warn' : ''}">
        <div><div class="stock-name">${esc(d.name)}${statusBadge}</div><div class="stock-code">${esc(d.code)}</div></div>
        <div>${d.exDate}</div>
        <div class="${urgent ? 'pnl-pos' : ''}" style="font-weight:${urgent?700:400}">${daysLabel}</div>
        <div>${d.payDate}</div>
        <div>${d.perShare != null ? '$'+d.perShare : '—'}</div>
        <div class="pnl-pos">${estIncome !== null ? fmt(estIncome) : '—'}</div>
        <div><button class="btn-ghost${sharesChanged ? ' btn-warn' : ''}" style="font-size:11px;padding:4px 8px" onclick="recordDividendFromSchedule('${esc(d.code)}','${d.exDate}')">${btnLabel}</button></div>
      </div>`;
    }).join('');
}

function recordDividendFromSchedule(code, exDate) {
  const entry = upcomingDivSchedule.find(e => e.code === code && e.exDate === exDate);
  if (!entry) return;
  if (!entry.perShare) { alert('每股配息資料不足，請改用手動記錄'); return; }

  const h = calcHoldings()[code];
  if (!h || !h.shares) { alert('找不到持股資料'); return; }

  const total = Math.round(entry.perShare * h.shares);
  const isUpdate = !!entry.recorded; // 股數變動後點「更新記錄」

  if (isUpdate) {
    // 找到原本的記錄並更新股數與總額
    const existingIdx = dividends.findIndex(d => d.code === code && d.date === entry.payDate);
    if (existingIdx >= 0) {
      dividends[existingIdx] = { ...dividends[existingIdx], shares: h.shares, total };
    } else {
      // 原記錄找不到（可能被手動刪除），重新新增
      dividends.push({ id: uid(), code, name: entry.name, date: entry.payDate, perShare: entry.perShare, shares: h.shares, total, note: `除息日 ${entry.exDate}` });
    }
  } else {
    // 首次記錄：防止重複
    const duplicate = dividends.some(d => d.code === code && d.date === entry.payDate);
    if (duplicate) {
      if (!confirm(`${entry.name} 在 ${entry.payDate} 的股息已記錄過，仍要再新增一筆嗎？`)) return;
    }
    dividends.push({ id: uid(), code, name: entry.name, date: entry.payDate, perShare: entry.perShare, shares: h.shares, total, note: `除息日 ${entry.exDate}` });
  }

  // 標記為已記錄，並儲存當時股數（用於偵測日後股數變動）
  upcomingDivSchedule = upcomingDivSchedule.map(e =>
    (e.code === code && e.exDate === exDate) ? { ...e, recorded: true, recordedShares: h.shares } : e
  );

  persistStock();
  save('fin_upcoming_divs_v2', upcomingDivSchedule);
  renderInvest();
}

function deleteDividendRecord(id) {
  const d = dividends.find(x => x.id === id);
  if (!d) return;
  if (!confirm(`確定刪除 ${d.date} ${d.name} +${fmt(d.total)} 的配息記錄？`)) return;
  dividends = dividends.filter(x => x.id !== id);
  upcomingDivSchedule = upcomingDivSchedule.map(e =>
    (e.code === d.code && e.payDate === d.date) ? { ...e, recorded: false, recordedShares: undefined } : e
  );
  save('fin_upcoming_divs_v2', upcomingDivSchedule);
  persistStock();
  renderInvest();
}

// 按下「更新股價」時查詢 TWSE 未來 90 天除息公告，自動更新排程
// - 未來確認除息 → confirmed: true（取代舊預估）
// - 今日除息 → 同時更新 STOCK_DIV_PATTERNS 以推算再下一次
// 回傳：找到的確認筆數
async function fetchAndUpdateDividendSchedule() {
  const today  = new Date(); today.setHours(0, 0, 0, 0);
  const future = new Date(today); future.setDate(future.getDate() + 90);
  const fmt8   = d => `${d.getFullYear()}${String(d.getMonth()+1).padStart(2,'0')}${String(d.getDate()).padStart(2,'0')}`;

  try {
    const res  = await fetch(`https://www.twse.com.tw/exchangeReport/TWT49U?response=json&strDate=${fmt8(today)}&endDate=${fmt8(future)}`);
    const data = await res.json();
    if (data.stat !== 'OK' || !data.data) return 0;

    const myCodeSet = new Set([...Object.keys(calcHoldings()), ...Object.keys(STOCK_DIV_PATTERNS)]);
    let changed = false;
    const foundCodes = [];

    data.data.forEach(row => {
      const code = row[1];
      if (!myCodeSet.has(code)) return;
      const m = row[0].match(/(\d+)年(\d+)月(\d+)日/);
      if (!m) return;
      const exDate   = `${parseInt(m[1])+1911}-${m[2].padStart(2,'0')}-${m[3].padStart(2,'0')}`;
      const perShare = parseFloat(row[5]);
      if (!perShare) return;

      const cfg     = STOCK_DIV_PATTERNS[code];
      const exD     = new Date(exDate); exD.setHours(0, 0, 0, 0);
      const isToday = exD.getTime() === today.getTime();

      // 今天除息 → 更新 patterns 以推算下次
      if (isToday && cfg) {
        cfg.lastEx       = exDate;
        cfg.lastPerShare = perShare;
        console.log(`[DivSchedule] ${code} 今日除息 $${perShare}`);
      }

      // 未來（含今天）確認除息 → 加入 confirmed 項目
      if (exD >= today) {
        const payOffset = cfg ? cfg.payOffset : 25;
        const payD      = new Date(exD); payD.setDate(payD.getDate() + payOffset);
        const name      = cfg ? cfg.name : code;
        upcomingDivSchedule = upcomingDivSchedule.filter(e => !(e.code === code && e.exDate === exDate));
        // 移除同代號的舊預估（非確認），保留其他代號
        upcomingDivSchedule = upcomingDivSchedule.filter(e => e.code !== code || e.confirmed);
        upcomingDivSchedule.push({ code, name, exDate, payDate: _fmtD(payD), perShare, confirmed: true });
        foundCodes.push(code);
        changed = true;
        console.log(`[DivSchedule] ${code} 確認除息 ${exDate} $${perShare}`);
      }
    });

    if (changed) {
      upcomingDivSchedule.sort((a, b) => a.exDate.localeCompare(b.exDate));
      save('fin_upcoming_divs_v2', upcomingDivSchedule);
      renderUpcomingDividends();
    }
    return foundCodes.length;
  } catch(e) {
    console.warn('[DivSchedule] TWSE 查詢失敗:', e.message);
    return 0;
  }
}

// ── 投資追蹤渲染 ─────────────────────────────────────────
// 各股累計配息：次數、金額、佔比、各年度明細（含目前持有但尚無配息的股票）
function renderDividendByStock() {
  const el = document.getElementById('div-by-stock-rows');
  if (!el) return;
  const by = {};
  dividends.forEach(d => {
    const b = by[d.code] || (by[d.code] = { name: d.name, total: 0, count: 0, years: {} });
    const y = (d.date || '').slice(0, 4);
    b.total += d.total || 0;
    b.count++;
    b.years[y] = (b.years[y] || 0) + (d.total || 0);
  });
  Object.entries(calcHoldings()).forEach(([code, h]) => {
    if (!by[code]) by[code] = { name: h.name, total: 0, count: 0, years: {} };
  });
  const rows  = Object.entries(by).sort((a, b) => b[1].total - a[1].total);
  const grand = rows.reduce((s, [, b]) => s + b.total, 0);
  const cnt   = rows.reduce((s, [, b]) => s + b.count, 0);
  if (!rows.length) {
    el.innerHTML = '<div style="color:var(--text3);font-size:13px;padding:8px 0">尚無股息記錄</div>';
    return;
  }
  el.innerHTML = rows.map(([code, b]) => {
    const pct = grand > 0 ? b.total / grand * 100 : 0;
    const yrs = Object.entries(b.years).sort().map(([y, v]) => `${y} ${fmt(v)}`).join(' ・ ');
    return `<div class="div-sum-row">
      <div><div class="stock-name">${esc(b.name)}</div><div class="stock-code">${esc(code)}</div></div>
      <div>${b.count ? b.count + ' 次' : '—'}</div>
      <div style="font-weight:700;color:var(--income-fg)">${b.total ? fmt(b.total) : '—'}</div>
      <div>${b.total ? pct.toFixed(1) + '%' : '—'}</div>
      ${b.total ? `<div class="div-sum-bar"><span style="width:${pct}%"></span></div>` : ''}
      ${yrs ? `<div class="div-sum-years">${yrs}</div>` : ''}
    </div>`;
  }).join('') + `<div class="div-sum-row div-sum-total">
      <div>合計</div><div>${cnt} 次</div><div style="color:var(--income-fg)">${fmt(grand)}</div><div></div>
    </div>`;
}

function renderInvest() {
  const holdings = calcHoldings();
  const realized = calcRealizedPnl();

  // 統計卡
  let totalCost = 0, totalValue = 0;
  Object.entries(holdings).forEach(([code, h]) => {
    const cur = parseFloat(stockPrices[code] || 0);
    totalCost  += h.totalCost;
    totalValue += cur * h.shares;
  });
  const unrealized   = totalValue - totalCost;
  const realizedTotal = realized.reduce((s, r) => s + r.pnl, 0);
  const divTotal      = dividends.reduce((s, d) => s + d.total, 0);

  document.getElementById('inv-cost').textContent      = fmt(Math.round(totalCost));
  document.getElementById('inv-value').textContent     = fmt(Math.round(totalValue));
  document.getElementById('inv-dividend-total').textContent = fmt(divTotal);

  // 報酬率摘要
  if (totalCost > 0) {
    const retNC  = unrealized / totalCost * 100;                       // 不含息
    const retTot = (unrealized + divTotal) / totalCost * 100;          // 含息
    const sign = v => v >= 0 ? '+' : '';
    const cls  = v => v >= 0 ? 'pnl-pos' : 'pnl-neg';

    const elNC  = document.getElementById('inv-return-nocoupon');
    const elTot = document.getElementById('inv-return-total');
    if (elNC) {
      elNC.textContent = sign(retNC) + retNC.toFixed(2) + '%';
      elNC.className = 'inv-return-val ' + cls(retNC);
      document.getElementById('inv-return-nocoupon-amt').textContent =
        sign(unrealized) + fmt(Math.round(unrealized)) + ' 元';
    }
    if (elTot) {
      elTot.textContent = sign(retTot) + retTot.toFixed(2) + '%';
      elTot.className = 'inv-return-val ' + cls(retTot);
      document.getElementById('inv-return-total-amt').textContent =
        sign(unrealized + divTotal) + fmt(Math.round(unrealized + divTotal)) + ' 元（含股息 ' + fmt(divTotal) + '）';
    }
  }

  const urEl = document.getElementById('inv-unrealized');
  urEl.textContent = (unrealized >= 0 ? '+' : '') + fmt(Math.round(unrealized));
  urEl.className   = 'stat-value ' + pnlClass(unrealized);

  const reEl = document.getElementById('inv-realized');
  reEl.textContent = (realizedTotal >= 0 ? '+' : '') + fmt(Math.round(realizedTotal));
  reEl.className   = 'stat-value ' + pnlClass(realizedTotal);

  // 持倉表
  const holdEl = document.getElementById('holdings-table');
  const holdEntries = Object.entries(holdings);
  if (!holdEntries.length) {
    holdEl.innerHTML = '<div class="empty-state">尚無持倉，點「＋ 新增交易」買入股票</div>';
  } else {
    const prevPrices = window.STOCK_PREV_PRICES || {};
    holdEl.innerHTML = holdEntries.map(([code, h]) => {
      const avgC = h.shares > 0 ? h.totalCost / h.shares : 0;
      const cur  = parseFloat(stockPrices[code] || 0);
      const prev = parseFloat(prevPrices[code] || 0);
      const mval = cur * h.shares;
      const pnl  = mval - h.totalCost;
      const pct  = h.totalCost > 0 ? (pnl / h.totalCost * 100) : 0;
      const daily = cur && prev ? (cur - prev) / prev * 100 : null;
      const dailyHTML = daily !== null
        ? `<span class="${pnlClass(daily)}">${pnlSign(daily)}${daily.toFixed(2)}%</span>`
        : '—';
      return `<div class="holding-row">
        <div><div class="stock-name">${esc(h.name)}</div><div class="stock-code">${esc(code)}</div></div>
        <div>${fmtN(h.shares)}</div>
        <div>$${fmtN(Math.round(avgC))}</div>
        <div>${cur ? '$' + fmtN(cur) : '—'}</div>
        <div>${dailyHTML}</div>
        <div>${cur ? fmt(Math.round(mval)) : '—'}</div>
        <div class="${pnlClass(pnl)}">${cur ? pnlSign(pnl)+fmt(Math.round(pnl)) : '—'}</div>
        <div class="${pnlClass(pct)}">${cur ? pnlSign(pct)+pct.toFixed(2)+'%' : '—'}</div>
      </div>`;
    }).join('');
  }

  // 股息記錄
  const divEl = document.getElementById('dividend-list');
  const sortedDiv = [...dividends].sort((a,b) => b.date.localeCompare(a.date)).slice(0, 20);
  divEl.innerHTML = sortedDiv.length ? sortedDiv.map(d =>
    `<div class="inv-stat-row" style="gap:6px">
      <span style="flex:1">${d.date} <span class="stock-code">${esc(d.code)}</span> ${esc(d.name)}</span>
      <span class="inv-stat-val income">+${fmt(d.total)}</span>
      <button class="btn-icon-del" onclick="deleteDividendRecord('${d.id}')" title="刪除此筆配息記錄">×</button>
    </div>`
  ).join('') : '<div style="color:var(--text3);font-size:13px;padding:8px 0">尚無股息記錄</div>';

  renderDividendByStock();

  // 已實現損益
  const realEl = document.getElementById('realized-list');
  realEl.innerHTML = realized.length ? [...realized].reverse().slice(0,8).map(r =>
    `<div class="inv-stat-row">
      <span>${r.date} <span class="stock-code">${esc(r.code)}</span> ${esc(r.name)} ×${fmtN(r.shares)}</span>
      <span class="inv-stat-val ${pnlClass(r.pnl)}">${pnlSign(r.pnl)}${fmt(Math.round(r.pnl))}</span>
    </div>`
  ).join('') : '<div style="color:var(--text3);font-size:13px;padding:8px 0">尚無已實現損益</div>';

  // 股價更新時間
  document.getElementById('prices-update-time').textContent =
    window.PRICES_UPDATED || '尚未更新';
  document.getElementById('prices-update-note').textContent =
    !window.PRICES_UPDATED || window.PRICES_UPDATED === '尚未更新' ? ''
      : window.PRICES_UPDATED.slice(0, 10) === today() ? '✅ 今日已更新'
      : '⚠️ 股價不是今天的，請按「更新股價」';

  // 不配息股票清單（累積型 ETF）
  const NON_DIV_STOCKS = new Set(['009816']);

  // 配息資訊表
  const divInfoEl = document.getElementById('dividend-info-rows');
  const divData   = stockDividends || window.STOCK_DIVIDENDS || {};
  // 先算各股動態殖利率
  const calcYield = (code, cur) => {
    const info = divData[code] || {};
    if (!cur || !info.lastDiv) return 0;
    const times = info.timesPerYear || 1;
    return info.lastDiv * times / cur * 100;
  };
  const calcAnnual = (code, cur, shares) => {
    const info = divData[code] || {};
    if (!cur || !info.lastDiv) return 0;
    const times = info.timesPerYear || 1;
    return Math.round(info.lastDiv * times * shares);
  };
  const totalAnnualDiv = holdEntries.reduce((s,[c,hh]) => {
    const cp = parseFloat(stockPrices[c]||0);
    return s + calcAnnual(c, cp, hh.shares);
  }, 0);

  divInfoEl.innerHTML = holdEntries.map(([code, h]) => {
    const cur    = parseFloat(stockPrices[code] || 0);
    const info   = divData[code] || {};
    const isNonDiv = NON_DIV_STOCKS.has(code);
    const yield_ = calcYield(code, cur);
    const lastD  = info.lastDiv || 0;
    const freq   = info.frequency || '—';
    const annual = calcAnnual(code, cur, h.shares);
    const pct    = totalAnnualDiv > 0 ? Math.round(annual/totalAnnualDiv*100) : 0;
    if (isNonDiv) {
      return `<div class="holding-row" style="grid-template-columns:1.6fr 0.8fr 0.9fr 1fr 1fr 1fr 0.8fr;opacity:0.75">
        <div><div class="stock-name">${esc(h.name)}</div><div class="stock-code">${esc(code)} <span class="non-div-badge">累積型</span></div></div>
        <div>${cur ? '$'+fmtN(cur) : '—'}</div>
        <div><span class="non-div-badge">不配息</span></div>
        <div style="color:var(--text3)">—</div>
        <div style="color:var(--text3)">—</div>
        <div style="color:var(--text3)">—</div>
        <div style="color:var(--text3)">—</div>
      </div>`;
    }
    return `<div class="holding-row" style="grid-template-columns:1.6fr 0.8fr 0.9fr 1fr 1fr 1fr 0.8fr">
      <div><div class="stock-name">${esc(h.name)}</div><div class="stock-code">${esc(code)}</div></div>
      <div>${cur ? '$'+fmtN(cur) : '—'}</div>
      <div style="font-size:12px;color:var(--text2)">${freq}</div>
      <div class="${yield_ > 0 ? 'pnl-pos' : 'pnl-zero'}">${yield_ ? yield_.toFixed(2)+'%' : '—'}</div>
      <div>${lastD ? '$'+fmtN(lastD) : '—'}</div>
      <div class="pnl-pos">${annual ? fmt(annual) : '—'}</div>
      <div style="color:var(--text3)">${pct ? pct+'%' : '—'}</div>
    </div>`;
  }).join('') +
  `<div class="annual-total-row" style="margin-top:6px">
    <span>預估年度總配息收入</span>
    <span class="pnl-pos">${fmt(totalAnnualDiv)}</span>
  </div>`;

  // 交易記錄
  const txEl = document.getElementById('stock-tx-list');
  txEl.innerHTML = [...stockTxs].sort((a,b) => b.date.localeCompare(a.date)).map(t =>
    `<div class="inv-tx-row">
      <span style="color:var(--text2);font-size:12px">${t.date}</span>
      <span><span class="inv-type-badge inv-type-${t.type}">${t.type==='buy'?'買入':t.type==='sell'?'賣出':'再投入'}</span></span>
      <span><span class="stock-name">${esc(t.name)}</span> <span class="stock-code">${esc(t.code)}</span></span>
      <span>${fmtN(t.shares)}</span>
      <span>$${fmtN(t.price)}</span>
      <span>${t.fee ? '$'+fmtN(t.fee) : '—'}</span>
      <span style="font-weight:600">${fmt(Math.round(t.shares*t.price + (t.type==='sell'?-1:1)*(t.fee||0)))}</span>
      <span><button class="icon-btn" onclick="deleteStockTx('${t.id}')">🗑️</button></span>
    </div>`
  ).join('') || '<div class="empty-state">尚無交易記錄</div>';

  renderUpcomingDividends();
  renderDividendTrendChart();
  checkPendingDividends();
}

// ── 配息待記錄提醒 ─────────────────────────────────────
function checkPendingDividends() {
  const bar = document.getElementById('div-remind-bar');
  if (!bar) return;

  const today = new Date(); today.setHours(0, 0, 0, 0);
  const holdings = calcHoldings();
  const pending = upcomingDivSchedule.filter(d =>
    !d.recorded && d.perShare != null && new Date(d.payDate) < today
  );

  if (!pending.length) { bar.classList.add('hidden'); return; }

  const totalIncome = pending.reduce((s, d) => {
    const h = holdings[d.code];
    return s + (h && d.perShare ? Math.round(d.perShare * h.shares) : 0);
  }, 0);

  document.getElementById('div-remind-title').innerHTML =
    `💰 有 ${pending.length} 筆配息已到帳，尚未記錄` +
    (totalIncome ? `，合計 <b style="color:var(--income-fg)">$${totalIncome.toLocaleString()}</b>` : '');

  document.getElementById('div-remind-items').innerHTML = pending.map(d => {
    const h = holdings[d.code];
    const income = h && d.perShare ? '$' + Math.round(d.perShare * h.shares).toLocaleString() : '';
    return `${d.name}（配息日 ${d.payDate}${income ? ' · ' + income : ''}）`;
  }).join('　');

  bar.classList.remove('hidden');

  // 重新綁定按鈕（避免重複 listener）
  const confirmBtn = document.getElementById('div-remind-confirm');
  const dismissBtn = document.getElementById('div-remind-dismiss');
  const newConfirm = confirmBtn.cloneNode(true);
  const newDismiss = dismissBtn.cloneNode(true);
  confirmBtn.parentNode.replaceChild(newConfirm, confirmBtn);
  dismissBtn.parentNode.replaceChild(newDismiss, dismissBtn);

  newConfirm.addEventListener('click', () => {
    pending.forEach(d => _recordDividendSilent(d.code, d.exDate));
    bar.classList.add('hidden');
    renderInvest();
  });
  newDismiss.addEventListener('click', () => bar.classList.add('hidden'));
}

function _recordDividendSilent(code, exDate) {
  const entry = upcomingDivSchedule.find(e => e.code === code && e.exDate === exDate);
  if (!entry || !entry.perShare) return;
  const h = calcHoldings()[code];
  if (!h || !h.shares) return;
  // 跳過重複
  if (dividends.some(d => d.code === code && d.date === entry.payDate)) return;
  const total = Math.round(entry.perShare * h.shares);
  dividends.push({ id: uid(), code, name: entry.name, date: entry.payDate, perShare: entry.perShare, shares: h.shares, total, note: `除息日 ${entry.exDate}` });
  upcomingDivSchedule = upcomingDivSchedule.map(e =>
    (e.code === code && e.exDate === exDate) ? { ...e, recorded: true } : e
  );
  persistStock();
  save('fin_upcoming_divs_v2', upcomingDivSchedule);
}

// ── 年度股息收入趨勢圖 ──────────────────────────────────
let divChartYear = new Date().getFullYear();
let _divTrendChart = null;

const DIV_COLORS = {
  '0050':'#4f7cff','0056':'#10b981','006208':'#f59e0b',
  '00878':'#8b5cf6','009816':'#06b6d4','00918':'#f43f5e',
};
const DIV_FALLBACK_COLORS = ['#4f7cff','#10b981','#f59e0b','#8b5cf6','#06b6d4','#f43f5e','#64748b','#ec4899'];

function renderDividendTrendChart() {
  const canvas = document.getElementById('chart-div-trend');
  if (!canvas) return;

  const year = divChartYear;
  const labelEl = document.getElementById('div-chart-year-label');
  const totalEl = document.getElementById('div-chart-year-total');
  if (labelEl) labelEl.textContent = year + ' 年';

  const monthKeys   = Array.from({length:12}, (_,i) => `${year}-${String(i+1).padStart(2,'0')}`);
  const monthLabels = ['1月','2月','3月','4月','5月','6月','7月','8月','9月','10月','11月','12月'];

  // 整理各股代號
  const codeMap = {};
  dividends.forEach(d => { codeMap[d.code] = d.name; });
  const codes = Object.keys(codeMap);

  const datasets = codes.map((code, i) => ({
    label: `${codeMap[code]} (${code})`,
    data: monthKeys.map(mk =>
      dividends.filter(d => d.code === code && d.date.startsWith(mk))
               .reduce((s, d) => s + d.total, 0)
    ),
    backgroundColor: DIV_COLORS[code] || DIV_FALLBACK_COLORS[i % DIV_FALLBACK_COLORS.length],
    borderRadius: 3,
    borderSkipped: false,
  }));

  const yearTotal = dividends.filter(d => d.date.startsWith(String(year)))
                             .reduce((s, d) => s + d.total, 0);
  if (totalEl) totalEl.textContent = yearTotal ? '$' + yearTotal.toLocaleString() : '$0';

  if (_divTrendChart) _divTrendChart.destroy();
  _divTrendChart = new Chart(canvas, {
    type: 'bar',
    data: { labels: monthLabels, datasets },
    options: {
      responsive: true, maintainAspectRatio: false,
      plugins: {
        legend: { position: 'bottom', labels: { boxWidth: 10, font: { size: 11 }, padding: 12 } },
        tooltip: {
          callbacks: {
            footer: items => '合計：$' + items.reduce((s, i) => s + i.raw, 0).toLocaleString()
          }
        }
      },
      scales: {
        x: { stacked: true, grid: { display: false }, ticks: { font: { size: 11 } } },
        y: { stacked: true, ticks: { font: { size: 11 }, callback: v => v ? '$'+v.toLocaleString() : '' }, grid: { color: 'rgba(0,0,0,.05)' } }
      }
    }
  });
}

function updatePrice(code, val) {
  const n = parseFloat(val);
  if (!isNaN(n) && n > 0) stockPrices[code] = n;
  else delete stockPrices[code];
  persistStock();
  const holdings = calcHoldings();
  const h = holdings[code]; if (!h) return;
  const mval = n * h.shares;
  const pnl  = mval - h.totalCost;
  const pct  = h.totalCost > 0 ? pnl / h.totalCost * 100 : 0;

  // 更新頂部統計卡
  let totalCost=0, totalValue=0;
  Object.entries(holdings).forEach(([c,hh]) => {
    const cp = parseFloat(stockPrices[c]||0);
    totalCost += hh.totalCost; totalValue += cp*hh.shares;
  });
  const ur = totalValue - totalCost;
  const urEl = document.getElementById('inv-unrealized');
  urEl.textContent = (ur>=0?'+':'')+fmt(Math.round(ur));
  urEl.className   = 'stat-value '+pnlClass(ur);
  document.getElementById('inv-value').textContent = fmt(Math.round(totalValue));
}

// 從 Yahoo Finance 抓單支股票的配息歷史，回傳 { lastDiv, timesPerYear, frequency }
async function fetchDividendInfo(code) {
  const yUrl = `https://query1.finance.yahoo.com/v8/finance/chart/${code}.TW?interval=1d&range=2y&events=dividends`;
  const res  = await fetch(`https://corsproxy.io/?${encodeURIComponent(yUrl)}`);
  const data = await res.json();
  const result = data?.chart?.result?.[0];
  if (!result?.events?.dividends) return null;

  const oneYearAgo = Date.now() - 365 * 24 * 60 * 60 * 1000;
  const divList = Object.values(result.events.dividends)
    .map(d => ({ amount: parseFloat(d.amount) || 0, date: d.date * 1000 }))
    .filter(d => d.amount > 0)
    .sort((a, b) => b.date - a.date); // 最新排前

  if (!divList.length) return null;

  const recentCount = divList.filter(d => d.date >= oneYearAgo).length;
  const timesPerYear = recentCount >= 10 ? 12 : recentCount >= 3 ? 4 : recentCount >= 2 ? 2 : 1;
  const frequency    = timesPerYear === 12 ? '每月配息' : timesPerYear === 4 ? '每季配息' : timesPerYear === 2 ? '每半年配息' : '每年配息';
  const lastDiv      = Math.round(divList[0].amount * 1000) / 1000;

  return { lastDiv, timesPerYear, frequency };
}

// 開啟網站時若股價不是今天的，自動更新一次（每個分頁只嘗試一次）
let _autoPriceTried = false;
function autoRefreshPricesIfStale() {
  if (_autoPriceTried) return;
  if ((window.PRICES_UPDATED || '').slice(0, 10) === today()) return;
  _autoPriceTried = true;
  refreshPrices(true);
}

async function refreshPrices(auto = false) {
  const btn = document.getElementById('btn-refresh-prices');
  if (btn) { btn.textContent = '🔄 更新中…'; btn.disabled = true; }

  const codes = Object.keys(calcHoldings());
  if (!codes.length) {
    if (btn) { btn.textContent = '🔄 更新股價'; btn.disabled = false; }
    return;
  }

  const newPrices     = {};
  const newPrevPrices = {};

  // ── 方法一：台灣證交所即時行情（股價 + 昨日收盤）──
  try {
    const ex_ch = codes.map(c => `tse_${c}.tw`).join('%7C');
    const res = await fetch(
      `https://mis.twse.com.tw/stock/api/getStockInfo.jsp?ex_ch=${ex_ch}&json=1&delay=0`
    );
    const data = await res.json();
    (data.msgArray || []).forEach(s => {
      const p = s.z !== '-' ? parseFloat(s.z) : NaN;
      const y = parseFloat(s.y);
      if (!isNaN(p) && p > 0) newPrices[s.c]     = Math.round(p * 100) / 100;
      if (!isNaN(y) && y > 0) newPrevPrices[s.c] = Math.round(y * 100) / 100;
    });
  } catch(e) {
    console.warn('[refreshPrices] 證交所即時 API 失敗:', e.message);
  }

  // ── 方法一.五：TWSE 每日收盤資料（收盤後 / 非交易時段用）──
  const missing = codes.filter(c => !newPrices[c]);
  if (missing.length > 0) {
    // 找最近的交易日（週六→週五，週日→週五）
    const d = new Date();
    const dow = d.getDay();
    if (dow === 0) d.setDate(d.getDate() - 2);
    if (dow === 6) d.setDate(d.getDate() - 1);
    const dateStr = `${d.getFullYear()}${String(d.getMonth()+1).padStart(2,'0')}${String(d.getDate()).padStart(2,'0')}`;

    const twseDaily = await Promise.allSettled(missing.map(async code => {
      const url = `https://www.twse.com.tw/exchangeReport/STOCK_DAY?response=json&date=${dateStr}&stockNo=${code}`;
      const res  = await fetch(url);
      const data = await res.json();
      if (data.stat !== 'OK' || !data.data?.length) return null;
      const rows = data.data;
      const last = rows[rows.length - 1];
      const prev = rows.length > 1 ? rows[rows.length - 2] : null;
      // 欄位順序：日期/股數/金額/開盤/最高/最低/收盤/漲跌/筆數
      const close    = parseFloat(String(last[6]).replace(/,/g, ''));
      const prevClose = prev ? parseFloat(String(prev[6]).replace(/,/g, '')) : null;
      if (!close || close <= 0) return null;
      return { code, close, prevClose };
    }));

    twseDaily.forEach(r => {
      if (r.status === 'fulfilled' && r.value) {
        newPrices[r.value.code] = r.value.close;
        if (r.value.prevClose > 0) newPrevPrices[r.value.code] = r.value.prevClose;
      }
    });
  }

  // ── 方法二：Yahoo Finance + CORS Proxy（補足缺失的股價，並同步抓配息）──
  const missingAfterTwse = codes.filter(c => !newPrices[c]);
  const yResults = await Promise.allSettled(codes.map(async code => {
    const needPrice = missingAfterTwse.includes(code);
    const yUrl = `https://query1.finance.yahoo.com/v8/finance/chart/${code}.TW?interval=1d&range=2y&events=dividends`;
    const res  = await fetch(`https://corsproxy.io/?${encodeURIComponent(yUrl)}`);
    const data = await res.json();
    const result = data?.chart?.result?.[0];
    const meta   = result?.meta;

    // 股價（只補缺）
    if (needPrice && meta?.regularMarketPrice > 0)
      newPrices[code]     = Math.round(meta.regularMarketPrice * 100) / 100;
    if (needPrice && meta?.previousClose > 0)
      newPrevPrices[code] = Math.round(meta.previousClose * 100) / 100;

    // 配息
    const divEvents = result?.events?.dividends;
    if (!divEvents) return { code, divInfo: null };

    const oneYearAgo = Date.now() - 365 * 24 * 60 * 60 * 1000;
    const divList = Object.values(divEvents)
      .map(d => ({ amount: parseFloat(d.amount) || 0, date: d.date * 1000 }))
      .filter(d => d.amount > 0)
      .sort((a, b) => b.date - a.date);

    if (!divList.length) return { code, divInfo: null };

    const recentCount  = divList.filter(d => d.date >= oneYearAgo).length;
    const timesPerYear = recentCount >= 10 ? 12 : recentCount >= 3 ? 4 : recentCount >= 2 ? 2 : 1;
    const frequency    = timesPerYear === 12 ? '每月配息' : timesPerYear === 4 ? '每季配息' : timesPerYear === 2 ? '每半年配息' : '每年配息';
    const lastDiv      = Math.round(divList[0].amount * 1000) / 1000;

    return { code, divInfo: { lastDiv, timesPerYear, frequency } };
  }));

  // 整合配息結果
  const newDividends = { ...(stockDividends || window.STOCK_DIVIDENDS || {}) };
  yResults.forEach(r => {
    if (r.status === 'fulfilled' && r.value?.divInfo) {
      newDividends[r.value.code] = r.value.divInfo;
    }
  });

  const successCount = codes.filter(c => newPrices[c]).length;

  if (successCount > 0) {
    Object.assign(stockPrices, newPrices);
    window.STOCK_PREV_PRICES = { ...(window.STOCK_PREV_PRICES || {}), ...newPrevPrices };
    const now = new Date();
    window.PRICES_UPDATED = `${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,'0')}-${String(now.getDate()).padStart(2,'0')} ${String(now.getHours()).padStart(2,'0')}:${String(now.getMinutes()).padStart(2,'0')}`;
    save('fin_prices_updated', window.PRICES_UPDATED);
  }

  // 不論股價是否成功，只要有配息資料就更新
  const divUpdated = yResults.some(r => r.status === 'fulfilled' && r.value?.divInfo);
  if (divUpdated) stockDividends = newDividends;

  if (successCount > 0 || divUpdated) {
    persistStock();
    renderInvest();
  }

  if (btn) { btn.textContent = '🔄 更新股價'; btn.disabled = false; }

  if (successCount === 0 && !divUpdated) {
    if (auto) showToast('股價自動更新失敗，可稍後按「更新股價」重試', 5000);
    else alert('無法取得資料\n\n可能原因：\n• 網路或 CORS 問題\n• 假日且尚無收盤資料\n\n請稍後再試');
  } else if (auto && successCount > 0) {
    showToast('已自動更新股價');
  }

  // 查詢 TWSE 未來 90 天確認除息公告，有新資料時顯示提示
  fetchAndUpdateDividendSchedule().then(found => {
    if (found > 0) showToast(`📅 找到 ${found} 筆確認除息資料，即將除息提醒已更新`);
  });
}

function deleteStockTx(id) {
  if (!confirm('確定刪除此交易記錄？')) return;
  stockTxs = stockTxs.filter(t => t.id !== id);
  persistStock(); renderInvest();
}

// 股票交易 Modal
let curSType = 'buy';
function openStockTxModal() {
  document.getElementById('st-date').value  = today();
  document.getElementById('st-code').value  = '';
  document.getElementById('st-name').value  = '';
  document.getElementById('st-shares').value= '';
  document.getElementById('st-price').value = '';
  document.getElementById('st-fee').value   = '';
  document.getElementById('st-note').value  = '';
  document.getElementById('st-total-preview').textContent = '總金額：$0';
  setCurSType('buy');
  document.getElementById('stock-tx-overlay').classList.remove('hidden');
}

function setCurSType(t) {
  curSType = t;
  document.querySelectorAll('.type-tab[data-stype]').forEach(b => {
    b.classList.toggle('active', b.dataset.stype === t);
  });
  document.getElementById('stock-tx-confirm').textContent = t === 'buy' ? '新增買入' : '新增賣出';
}

function calcStockPreview() {
  const shares = parseFloat(document.getElementById('st-shares').value) || 0;
  const price  = parseFloat(document.getElementById('st-price').value)  || 0;
  const fee    = parseFloat(document.getElementById('st-fee').value)    || 0;
  const total  = shares * price + (curSType === 'buy' ? fee : -fee);
  document.getElementById('st-total-preview').textContent = `總金額：${fmt(Math.round(total))}`;
}

// 股息 Modal
function openDividendModal() {
  document.getElementById('div-date').value     = today();
  document.getElementById('div-code').value     = '';
  document.getElementById('div-name').value     = '';
  document.getElementById('div-per-share').value= '';
  document.getElementById('div-shares').value   = '';
  document.getElementById('div-total').value    = '';
  document.getElementById('div-note').value     = '';
  document.getElementById('dividend-overlay').classList.remove('hidden');
}

function calcDivPreview() {
  const ps = parseFloat(document.getElementById('div-per-share').value) || 0;
  const sh = parseFloat(document.getElementById('div-shares').value)    || 0;
  if (ps && sh && !document.getElementById('div-total').value) {
    document.getElementById('div-total').value = Math.round(ps * sh);
  }
}

// 統計卡
function renderStats() {
  document.getElementById('current-month-label').textContent = mLabel(curMonth);
  const txs     = txOfMonth(curMonth);
  const income  = sum(txs,'income');
  const expense = sum(txs,'expense');
  const balance = income - expense;
  const allInc  = sum(transactions,'income');
  const allExp  = sum(transactions,'expense');

  document.getElementById('stat-income').textContent  = fmt(income);
  document.getElementById('stat-expense').textContent = fmt(expense);

  const balEl = document.getElementById('stat-balance');
  balEl.textContent = fmt(balance);
  balEl.style.color = balance >= 0 ? 'var(--balance-fg)' : 'var(--expense-fg)';

  document.getElementById('stat-total').textContent = fmt(allInc - allExp);
}

// 圖表
function renderCharts() {
  const txs = txOfMonth(curMonth);

  // 支出圓餅
  const expGroups = groupByCat(txs.filter(t=>t.type==='expense'));
  destroyChart('pie');
  if (expGroups.length) {
    charts['pie'] = new Chart(document.getElementById('chart-expense-pie'), {
      type: 'doughnut',
      data: {
        labels: expGroups.map(r=>getCat(r.id).name),
        datasets: [{ data: expGroups.map(r=>r.total),
          backgroundColor: expGroups.map(r=>getCat(r.id).color),
          borderWidth: 2, borderColor:'#fff' }]
      },
      options: {
        cutout:'58%',
        plugins:{ legend:{ position:'bottom', labels:{ font:{size:11}, padding:8, boxWidth:12 }} },
      }
    });
  } else {
    const ctx = document.getElementById('chart-expense-pie').getContext('2d');
    ctx.clearRect(0,0,300,300);
  }

  // 每日長條圖（本月）
  destroyChart('bar');
  const d0  = new Date(curMonth+'-01');
  const days= new Date(d0.getFullYear(), d0.getMonth()+1, 0).getDate();
  const labels=[], incArr=[], expArr=[];
  for(let i=1;i<=days;i++){
    const ds = curMonth+'-'+String(i).padStart(2,'0');
    const dt = txs.filter(t=>t.date===ds);
    labels.push(i);
    incArr.push(sum(dt,'income'));
    expArr.push(sum(dt,'expense'));
  }
  charts['bar'] = new Chart(document.getElementById('chart-daily-bar'),{
    type:'bar',
    data:{
      labels,
      datasets:[
        {label:'收入',data:incArr,backgroundColor:'#86efac',borderRadius:3},
        {label:'支出',data:expArr,backgroundColor:'#fca5a5',borderRadius:3},
      ]
    },
    options:{
      plugins:{ legend:{ labels:{ font:{size:11}, padding:8, boxWidth:12 }} },
      scales:{ y:{ beginAtZero:true, ticks:{ callback:v=>'$'+v.toLocaleString(), font:{size:10} }},
               x:{ ticks:{ font:{size:10} }} },
      responsive:true, maintainAspectRatio:false,
    }
  });
}

function renderBudgetMini() {
  const txs = txOfMonth(curMonth);
  const expCats = categories.filter(c=>c.type==='expense');
  const rows = expCats.map(c=>{
    const key = curMonth+'-'+c.id;
    const budget = budgets[key];
    if(!budget) return null;
    const spent = txs.filter(t=>t.type==='expense'&&t.categoryId===c.id).reduce((a,t)=>a+t.amount,0);
    const pct = Math.min(Math.round(spent/budget*100),100);
    const color = spent>budget?'#ef4444':pct>80?'#f59e0b':'#22c55e';
    return `<div class="budget-mini-item">
      <div class="budget-mini-head"><strong>${c.icon} ${c.name}</strong><span>${fmt(spent)}/${fmt(budget)}</span></div>
      <div class="prog-bg"><div class="prog-fill" style="width:${pct}%;background:${color}"></div></div>
    </div>`;
  }).filter(Boolean);
  document.getElementById('budget-mini-list').innerHTML =
    rows.length ? rows.join('') : '<div style="color:var(--text3);font-size:12px;padding:8px 0">尚未設定預算</div>';
}

// 記帳明細表
function renderTable() {
  document.getElementById('ledger-month-label').textContent = mLabel(curMonth);
  const type  = document.getElementById('filter-type').value;
  const catId = document.getElementById('filter-cat').value;

  // 填充分類篩選
  const catSel = document.getElementById('filter-cat');
  const prev   = catSel.value;
  catSel.innerHTML = '<option value="all">全部分類</option>' +
    categories.map(c=>`<option value="${c.id}">${c.icon} ${c.name}</option>`).join('');
  catSel.value = prev;

  const keyword   = (document.getElementById('search-tx')?.value || '').trim().toLowerCase();
  const minAmount = parseFloat(document.getElementById('filter-min-amount')?.value) || 0;
  let txs = txOfMonth(curMonth).sort((a,b)=>b.date.localeCompare(a.date));
  if(type!=='all') txs = txs.filter(t=>t.type===type);
  if(catId!=='all') txs = txs.filter(t=>t.categoryId===catId);
  if(minAmount > 0) txs = txs.filter(t => t.amount >= minAmount);
  if(keyword) txs = txs.filter(t => {
    const cat = getCat(t.categoryId);
    return (t.note||'').toLowerCase().includes(keyword) || cat.name.toLowerCase().includes(keyword);
  });

  const body = document.getElementById('tx-table-body');
  if(!txs.length){
    body.innerHTML = '<div class="empty-state">本月還沒有記錄，點右上角「＋ 新增記錄」開始吧！</div>';
  } else {
    body.innerHTML = txs.map(t=>{
      const cat = getCat(t.categoryId);
      const typeLbl = t.type==='income' ? '收入' : '支出';
      const sign = t.type==='income' ? '+' : '-';
      const catBg = cat.color+'22';
      return `<div class="tx-row" data-id="${t.id}">
        <span class="col-date">${t.date}</span>
        <span class="col-type"><span class="type-badge ${t.type}">${typeLbl}</span></span>
        <span class="col-cat"><span class="cat-badge" style="background:${catBg};color:${cat.color}">${cat.icon} ${cat.name}</span></span>
        <span class="col-note">${t.note ? esc(t.note) : '<span class="col-note-empty">—</span>'}</span>
        <span class="col-amount ${t.type}">${sign}${fmt(t.amount)}</span>
        <span class="col-actions">
          <button class="icon-btn" onclick="openEditModal('${t.id}')">✏️</button>
          <button class="icon-btn" onclick="deleteTx('${t.id}')">🗑️</button>
        </span>
      </div>`;
    }).join('');
  }
  document.getElementById('tx-count').textContent = txs.length + ' 筆記錄';
}

// 分類管理
function renderCats() {
  ['expense','income'].forEach(type=>{
    const id = 'cat-'+type+'-list';
    const cats = categories.filter(c=>c.type===type);
    document.getElementById(id).innerHTML = cats.map(c=>`
      <div class="cat-row" data-id="${c.id}">
        <div class="cat-dot" style="background:${c.color}"></div>
        <span class="cat-name">${c.icon} ${c.name}</span>
        <button class="cat-action" onclick="openEditCat('${c.id}')">✏️</button>
        <button class="cat-action" onclick="deleteCat('${c.id}')">🗑️</button>
      </div>`).join('');
  });
}

// ── 新增記錄 ─────────────────────────────────────────────
function openAddModal() {
  document.getElementById('f-amount').value = '';
  document.getElementById('f-note').value   = '';
  document.getElementById('f-date').value   = today();
  setAddType(addType);
  document.getElementById('add-overlay').classList.remove('hidden');
  document.getElementById('f-amount').focus();
}

function setAddType(type) {
  addType = type;
  document.querySelectorAll('.type-tab').forEach(btn=>{
    btn.classList.toggle('active', btn.dataset.type===type);
  });
  populateCatSelect('f-cat', type);
  document.getElementById('add-submit-btn').textContent = type==='expense' ? '新增支出' : '新增收入';
}

function populateCatSelect(selId, type) {
  const sel  = document.getElementById(selId);
  const cats = categories.filter(c=>c.type===type);
  sel.innerHTML = cats.map(c=>`<option value="${c.id}">${c.icon} ${c.name}</option>`).join('');
}

function closeAddModal() { document.getElementById('add-overlay').classList.add('hidden'); }

document.addEventListener('DOMContentLoaded', ()=>{

  // 導覽列切換
  document.querySelectorAll('.nav-item').forEach(btn => {
    btn.addEventListener('click', () => showPage(btn.dataset.page));
  });

  // 新增按鈕
  document.getElementById('btn-add-quick').addEventListener('click', openAddModal);
  document.getElementById('add-modal-close').addEventListener('click', closeAddModal);
  document.getElementById('add-overlay').addEventListener('click', e=>{
    if(e.target===document.getElementById('add-overlay')) closeAddModal();
  });

  // type tab
  document.querySelectorAll('.type-tab').forEach(btn=>{
    btn.addEventListener('click', ()=>setAddType(btn.dataset.type));
  });

  // 新增表單提交
  document.getElementById('add-form').addEventListener('submit', e=>{
    e.preventDefault();
    const amount = parseFloat(document.getElementById('f-amount').value);
    if(isNaN(amount)||amount<=0){ alert('請輸入有效金額'); return; }
    transactions.push({
      id: uid(), type: addType, amount,
      categoryId: document.getElementById('f-cat').value,
      date: document.getElementById('f-date').value,
      note: document.getElementById('f-note').value.trim(),
    });
    persist();
    closeAddModal();
    renderAll();
  });

  // 月份切換（首頁）
  document.getElementById('prev-month').addEventListener('click', ()=>{ curMonth=mAdd(curMonth,-1); renderAll(); });
  document.getElementById('next-month').addEventListener('click', ()=>{ curMonth=mAdd(curMonth, 1); renderAll(); });
  // 月份切換（明細頁）
  document.getElementById('ledger-prev-month').addEventListener('click', ()=>{ curMonth=mAdd(curMonth,-1); renderAll(); });
  document.getElementById('ledger-next-month').addEventListener('click', ()=>{ curMonth=mAdd(curMonth, 1); renderAll(); });
  document.getElementById('prev-year').addEventListener('click', ()=>{ curYear--; renderAnnual(); });
  document.getElementById('next-year').addEventListener('click', ()=>{ curYear++; renderAnnual(); });

  // 投資追蹤 ── 開啟 Modal
  document.getElementById('btn-add-stock-tx').addEventListener('click', openStockTxModal);
  document.getElementById('btn-add-dividend').addEventListener('click', openDividendModal);

  // 股票類型切換
  document.querySelectorAll('.type-tab[data-stype]').forEach(btn => {
    btn.addEventListener('click', () => setCurSType(btn.dataset.stype));
  });

  // 金額即時預覽
  ['st-shares','st-price','st-fee'].forEach(id => {
    document.getElementById(id).addEventListener('input', calcStockPreview);
  });
  ['div-per-share','div-shares'].forEach(id => {
    document.getElementById(id).addEventListener('input', calcDivPreview);
  });

  // 關閉 Modal
  document.getElementById('stock-tx-modal-close').addEventListener('click', () =>
    document.getElementById('stock-tx-overlay').classList.add('hidden'));
  document.getElementById('stock-tx-overlay').addEventListener('click', e => {
    if (e.target === document.getElementById('stock-tx-overlay'))
      document.getElementById('stock-tx-overlay').classList.add('hidden');
  });
  document.getElementById('dividend-modal-close').addEventListener('click', () =>
    document.getElementById('dividend-overlay').classList.add('hidden'));
  document.getElementById('dividend-overlay').addEventListener('click', e => {
    if (e.target === document.getElementById('dividend-overlay'))
      document.getElementById('dividend-overlay').classList.add('hidden');
  });

  // 輸入股票代號 → 自動帶出名稱（常用清單 → 過去交易／股息記錄 → 查不到則手動輸入）
  const lookupStockName = code => DRIP_STOCKS[code]
    || stockTxs.find(t => t.code === code)?.name
    || dividends.find(d => d.code === code)?.name
    || '';
  [['st-code', 'st-name'], ['div-code', 'div-name']].forEach(([codeId, nameId]) => {
    const codeEl = document.getElementById(codeId);
    const nameEl = document.getElementById(nameId);
    codeEl.addEventListener('input', () => {
      const code  = codeEl.value.trim().toUpperCase();
      const found = lookupStockName(code);
      if (found) {
        nameEl.value = found;
        nameEl.dataset.auto = '1';
        nameEl.placeholder = '';
      } else if (nameEl.dataset.auto === '1' || !nameEl.value) {
        nameEl.value = '';
        nameEl.dataset.auto = '';
        nameEl.placeholder = code ? '查無此代號，請手動輸入' : '輸入代號後自動帶入';
      }
    });
    nameEl.addEventListener('input', () => { nameEl.dataset.auto = ''; });
  });

  // 確認新增交易
  document.getElementById('stock-tx-confirm').addEventListener('click', () => {
    const code   = document.getElementById('st-code').value.trim().toUpperCase();
    const name   = document.getElementById('st-name').value.trim();
    const shares = parseFloat(document.getElementById('st-shares').value);
    const price  = parseFloat(document.getElementById('st-price').value);
    const fee    = parseFloat(document.getElementById('st-fee').value) || 0;
    const date   = document.getElementById('st-date').value;
    const note   = document.getElementById('st-note').value.trim();
    if (!code || !name || !shares || !price || !date) { alert('請填寫完整資料'); return; }
    stockTxs.push({ id: uid(), type: curSType, code, name, shares, price, fee, date, note });
    persistStock();
    document.getElementById('stock-tx-overlay').classList.add('hidden');
    renderInvest();
  });

  // 確認新增股息
  document.getElementById('dividend-confirm').addEventListener('click', () => {
    const code = document.getElementById('div-code').value.trim().toUpperCase();
    const name = document.getElementById('div-name').value.trim();
    const date = document.getElementById('div-date').value;
    const perShare = parseFloat(document.getElementById('div-per-share').value) || 0;
    const shares   = parseFloat(document.getElementById('div-shares').value)    || 0;
    const total    = parseFloat(document.getElementById('div-total').value) || Math.round(perShare * shares);
    const note     = document.getElementById('div-note').value.trim();
    if (!code || !name || !date || !total) { alert('請填寫完整資料'); return; }
    dividends.push({ id: uid(), code, name, date, perShare, shares, total, note });
    persistStock();
    document.getElementById('dividend-overlay').classList.add('hidden');
    renderInvest();
  });

  // 篩選
  ['filter-type','filter-cat'].forEach(id=>{
    document.getElementById(id).addEventListener('change', renderTable);
  });
  document.getElementById('filter-min-amount')?.addEventListener('input', renderTable);

  // 匯出 CSV
  document.getElementById('btn-export-csv').addEventListener('click', ()=>{
    const txs = txOfMonth(curMonth);
    const rows = [['日期','類型','分類','金額','備註'],
      ...txs.map(t=>{
        const c = getCat(t.categoryId);
        return [t.date, t.type==='income'?'收入':'支出', c.name, t.amount, t.note||''];
      })
    ];
    const csv  = rows.map(r=>r.join(',')).join('\n');
    const blob = new Blob(['﻿'+csv],{type:'text/csv;charset=utf-8;'});
    const a    = document.createElement('a');
    a.href     = URL.createObjectURL(blob);
    a.download = `記帳_${curMonth}.csv`;
    a.click();
  });

  // 分類新增按鈕
  document.querySelectorAll('.add-cat-btn').forEach(btn=>{
    btn.addEventListener('click', ()=>openAddCat(btn.dataset.type));
  });

  // ── 快捷鍵 ──
  document.addEventListener('keydown', e => {
    const tag = document.activeElement.tagName;
    if (['INPUT','SELECT','TEXTAREA'].includes(tag)) return;
    if (e.key === 'n' || e.key === 'N') openAddModal();
    if (e.key === 'Escape') document.querySelectorAll('.overlay:not(.hidden)').forEach(o => o.classList.add('hidden'));
  });

  // ── 搜尋 ──
  document.getElementById('search-tx').addEventListener('input', renderTable);

  // ── 月份比較初始化 ──
  const prevM = mAdd(curMonth, -1);
  document.getElementById('cmp-month-a').value = prevM;
  document.getElementById('cmp-month-b').value = curMonth;
  document.getElementById('cmp-month-a').addEventListener('change', renderCompare);
  document.getElementById('cmp-month-b').addEventListener('change', renderCompare);

  // ── 重複記帳 ──
  document.getElementById('btn-add-recurring').addEventListener('click', openAddRecurring);
  document.getElementById('btn-import-recurring').addEventListener('click', importRecurring);
  document.getElementById('recurring-modal-close').addEventListener('click', () =>
    document.getElementById('recurring-overlay').classList.add('hidden'));
  document.getElementById('recurring-overlay').addEventListener('click', e => {
    if (e.target === document.getElementById('recurring-overlay'))
      document.getElementById('recurring-overlay').classList.add('hidden');
  });
  document.getElementById('recurring-confirm').addEventListener('click', () => {
    const name   = document.getElementById('rc-name').value.trim();
    const amount = parseFloat(document.getElementById('rc-amount').value);
    const catId  = document.getElementById('rc-cat').value;
    if (!name || !amount) { alert('請填寫名稱與金額'); return; }
    recurring.push({ id: uid(), name, categoryId: catId, amount });
    save('fin_recurring', recurring);
    document.getElementById('recurring-overlay').classList.add('hidden');
    renderRecurring();
  });

  // ── 每月提醒 ──
  checkMonthlyReminder();

  // 編輯記錄 modal
  document.getElementById('edit-modal-close').addEventListener('click', closeEditModal);
  document.getElementById('edit-overlay').addEventListener('click', e=>{
    if(e.target===document.getElementById('edit-overlay')) closeEditModal();
  });
  document.getElementById('edit-confirm-btn').addEventListener('click', confirmEdit);

  // 分類 modal
  document.getElementById('cat-modal-close').addEventListener('click', closeCatModal);
  document.getElementById('cat-overlay').addEventListener('click', e=>{
    if(e.target===document.getElementById('cat-overlay')) closeCatModal();
  });
  document.getElementById('cat-confirm-btn').addEventListener('click', confirmCat);

  // 股息趨勢圖年份切換
  document.getElementById('div-chart-prev-year').addEventListener('click', () => { divChartYear--; renderDividendTrendChart(); });
  document.getElementById('div-chart-next-year').addEventListener('click', () => { divChartYear++; renderDividendTrendChart(); });

  // 投資頁 Tab 切換
  document.querySelectorAll('.invest-tab').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.invest-tab').forEach(b => b.classList.remove('active'));
      document.querySelectorAll('.invest-pane').forEach(p => p.style.display = 'none');
      btn.classList.add('active');
      document.querySelector(`.invest-pane[data-ipane="${btn.dataset.itab}"]`).style.display = 'block';
    });
  });

  initUpcomingDivSchedule();
  initFx();
  initDripData();
  migrateDripTxNotes();
  renderDrip();
  renderAll();
  // 雲端同步由 firebase-config.js 的 onAuthStateChanged 觸發（cloudLoad 結束後會自動更新股價）
  // 本機 file:// 模式沒有雲端載入，直接檢查股價是否過期
  if (!window.cloudSync) autoRefreshPricesIfStale();
});

// ── 刪除記錄 ─────────────────────────────────────────────
function deleteTx(id){
  if(!confirm('確定刪除此筆記錄？')) return;
  transactions = transactions.filter(t=>t.id!==id);
  persist(); renderAll();
}

// ── 編輯記錄 ─────────────────────────────────────────────
function openEditModal(id){
  const t = transactions.find(x=>x.id===id);
  if(!t) return;
  editingId = id;
  document.getElementById('e-amount').value = t.amount;
  document.getElementById('e-date').value   = t.date;
  document.getElementById('e-note').value   = t.note||'';
  populateCatSelect('e-cat', t.type);
  document.getElementById('e-cat').value    = t.categoryId;
  document.getElementById('edit-overlay').classList.remove('hidden');
}
function closeEditModal(){ document.getElementById('edit-overlay').classList.add('hidden'); editingId=null; }
function confirmEdit(){
  const t = transactions.find(x=>x.id===editingId);
  if(!t) return;
  const amt = parseFloat(document.getElementById('e-amount').value);
  if(isNaN(amt)||amt<0){ alert('請輸入有效金額'); return; }
  t.amount     = amt;
  t.categoryId = document.getElementById('e-cat').value;
  t.date       = document.getElementById('e-date').value;
  t.note       = document.getElementById('e-note').value.trim();
  persist(); closeEditModal(); renderAll();
}

// ── 分類管理 ─────────────────────────────────────────────
function toggleSection(bodyId, iconId) {
  const body = document.getElementById(bodyId);
  const icon = document.getElementById(iconId);
  const isOpen = body.style.display !== 'none';
  body.style.display = isOpen ? 'none' : 'block';
  icon.textContent   = isOpen ? '▶ 展開編輯' : '▼ 收起';
}

function toggleCatSection() { toggleSection('cat-section-body', 'cat-toggle-icon'); }

function openAddCat(type){
  catMeta = { type, editId:null };
  document.getElementById('cat-modal-title').textContent = '新增'+(type==='expense'?'支出':'收入')+'分類';
  document.getElementById('cm-name').value  = '';
  document.getElementById('cm-icon').value  = '';
  document.getElementById('cm-color').value = '#4f7cff';
  document.getElementById('cat-overlay').classList.remove('hidden');
}
function openEditCat(id){
  const c = categories.find(x=>x.id===id);
  if(!c) return;
  catMeta = { type:c.type, editId:id };
  document.getElementById('cat-modal-title').textContent = '編輯分類';
  document.getElementById('cm-name').value  = c.name;
  document.getElementById('cm-icon').value  = c.icon||'';
  document.getElementById('cm-color').value = c.color;
  document.getElementById('cat-overlay').classList.remove('hidden');
}
function closeCatModal(){ document.getElementById('cat-overlay').classList.add('hidden'); }
function confirmCat(){
  const name  = document.getElementById('cm-name').value.trim();
  const icon  = document.getElementById('cm-icon').value.trim()||'📌';
  const color = document.getElementById('cm-color').value;
  if(!name){ alert('請輸入分類名稱'); return; }
  if(catMeta.editId){
    const c = categories.find(x=>x.id===catMeta.editId);
    if(c){ c.name=name; c.icon=icon; c.color=color; }
  } else {
    categories.push({ id:uid(), type:catMeta.type, name, icon, color });
  }
  persist(); closeCatModal(); renderCats();
}
function deleteCat(id){
  if(!confirm('確定刪除此分類？（相關記錄不受影響）')) return;
  categories = categories.filter(c=>c.id!==id);
  persist(); renderCats();
}

// ══════════════════════════════════════════════
// ── 外幣管理 ──────────────────────────────────
// ══════════════════════════════════════════════

const FX_META = {
  USD: { name: '美元',     flag: '🇺🇸' },
  JPY: { name: '日圓',     flag: '🇯🇵' },
  HKD: { name: '港幣',     flag: '🇭🇰' },
  EUR: { name: '歐元',     flag: '🇪🇺' },
  AUD: { name: '澳幣',     flag: '🇦🇺' },
  CNY: { name: '人民幣',   flag: '🇨🇳' },
  SGD: { name: '新加坡幣', flag: '🇸🇬' },
  GBP: { name: '英鎊',     flag: '🇬🇧' },
};

// fin_fx_v2: [{id, code, amount, avgBuyRate}]  ← 持倉（avgBuyRate 可為 null）
// fin_fx_tx: [{id, date, code, amount, buyRate, twdCost}]  ← 每筆買入記錄
let fxHoldings = load('fin_fx_v2', null);
let fxTxs      = load('fin_fx_tx', []);
let fxRates    = load('fin_fx_rates', {});
let fxUpdated  = load('fin_fx_updated', null);

function initFx() {
  if (!fxHoldings) {
    fxHoldings = [
      { id: 'fx001', code: 'USD', amount: 63.32,  avgBuyRate: 32.25  },
      { id: 'fx002', code: 'JPY', amount: 53427,  avgBuyRate: 0.2047 },
      { id: 'fx003', code: 'HKD', amount: 101.7,  avgBuyRate: null   },
    ];
    save('fin_fx_v2', fxHoldings);
  }
  fxHoldings.forEach(h => { if (!('avgBuyRate' in h)) h.avgBuyRate = null; });
  renderFx();
}

function saveFx() {
  save('fin_fx_v2', fxHoldings);
  save('fin_fx_tx', fxTxs);
  save('fin_fx_rates', fxRates);
  save('fin_fx_updated', fxUpdated);
  localStorage.setItem('fin_last_modified', Date.now());
  cloudSave();
}

function renderFx() {
  const rowsEl   = document.getElementById('fx-rows');
  const txRowsEl = document.getElementById('fx-tx-rows');
  if (!rowsEl) return;

  let totalTwd = 0, totalPnl = 0, hasPnl = false;

  // ── 持倉表格
  rowsEl.innerHTML = fxHoldings.map(h => {
    const meta      = FX_META[h.code] || { name: h.code, flag: '💵' };
    const rate      = fxRates[h.code] || null;
    const twd       = rate ? Math.round(h.amount * rate) : null;
    if (twd) totalTwd += twd;

    const buyRateStr = h.avgBuyRate != null
      ? (h.code === 'JPY' ? (h.avgBuyRate * 100).toFixed(3) + ' /100' : h.avgBuyRate.toFixed(4))
      : '—';
    const curRateStr = rate
      ? (h.code === 'JPY' ? (rate * 100).toFixed(3) + ' /100' : rate.toFixed(4))
      : '—';

    let pnlStr = '—', pnlCls = '';
    if (rate && h.avgBuyRate != null) {
      const cost = Math.round(h.amount * h.avgBuyRate);
      const pnl  = twd - cost;
      totalPnl += pnl; hasPnl = true;
      pnlStr = (pnl >= 0 ? '+' : '') + fmt(pnl);
      pnlCls = pnl >= 0 ? 'pnl-pos' : 'pnl-neg';
    }

    return `<div class="fx-row">
      <div><span class="fx-flag">${meta.flag}</span><span class="fx-code">${h.code}</span> <span class="fx-name">${meta.name}</span></div>
      <span style="text-align:right;font-weight:600">${fmtFxAmt(h.code, h.amount)}</span>
      <span style="text-align:right;color:var(--text2)">${buyRateStr}</span>
      <span style="text-align:right;color:var(--text2)">${curRateStr}</span>
      <span style="text-align:right;font-weight:600">${twd ? fmt(twd) : '—'}</span>
      <span style="text-align:right" class="${pnlCls}">${pnlStr}</span>
      <div class="fx-row-actions">
        <button class="icon-btn" onclick="deleteFxHolding('${h.id}')" title="刪除">🗑️</button>
      </div>
    </div>`;
  }).join('') || '<div style="color:var(--text3);font-size:13px;padding:12px 4px">尚無外幣紀錄</div>';

  // ── 摘要卡片
  const totalEl = document.getElementById('fx-total-twd');
  if (totalEl) totalEl.textContent = totalTwd ? fmt(totalTwd) : '—';
  const pnlEl = document.getElementById('fx-total-pnl');
  if (pnlEl) {
    if (hasPnl) {
      pnlEl.textContent = (totalPnl >= 0 ? '+' : '') + fmt(totalPnl);
      pnlEl.className = 'stat-value ' + (totalPnl >= 0 ? 'pnl-pos' : 'pnl-neg');
    } else {
      pnlEl.textContent = '—';
      pnlEl.className = 'stat-value';
    }
  }

  // ── 匯率更新時間
  const bar = document.getElementById('fx-updated-bar');
  if (bar && fxUpdated) {
    document.getElementById('fx-updated-time').textContent = fxUpdated;
    bar.style.display = 'block';
  }

  // ── 交易記錄（買入＋使用）
  if (!txRowsEl) return;
  const sorted = [...fxTxs].sort((a, b) => b.date.localeCompare(a.date));
  txRowsEl.innerHTML = sorted.map(t => {
    const meta    = FX_META[t.code] || { name: t.code, flag: '💵' };
    const txType  = t.type || 'buy';
    const isSpend = txType === 'spend';
    const rateStr = !isSpend && t.buyRate != null
      ? (t.code === 'JPY' ? (t.buyRate * 100).toFixed(3) + ' /100' : t.buyRate.toFixed(4))
      : (isSpend ? (t.note || '—') : '—');
    const costStr = !isSpend && t.twdCost ? fmt(t.twdCost) : '—';
    const amtColor = isSpend ? 'color:#e65100;font-weight:600' : 'font-weight:600';
    const amtPrefix = isSpend ? '−' : '+';
    return `<div class="fx-tx-row">
      <span style="color:var(--text2)">${t.date}</span>
      <span>${meta.flag} ${t.code}</span>
      <span>${isSpend ? '<span class="fx-badge-spend">✈️ 使用</span>' : '<span class="fx-badge-buy">💰 買入</span>'}</span>
      <span style="text-align:right;${amtColor}">${amtPrefix}${fmtFxAmt(t.code, t.amount)}</span>
      <span style="text-align:right;color:var(--text2)">${rateStr}</span>
      <span style="text-align:right">${costStr}</span>
      <div style="text-align:right"><button class="icon-btn" onclick="deleteFxTx('${t.id}')">🗑️</button></div>
    </div>`;
  }).join('') || '<div style="color:var(--text3);font-size:13px;padding:12px 4px">尚無交易記錄</div>';
}

function fmtFxAmt(code, amount) {
  const decimals = (code === 'JPY' || code === 'CNY') ? 0 : 2;
  return amount.toLocaleString(undefined, { minimumFractionDigits: 0, maximumFractionDigits: decimals }) + ' ' + code;
}

async function refreshFxRates() {
  const btn = document.getElementById('fx-refresh-btn');
  if (btn) btn.textContent = '⏳ 更新中…';
  try {
    const res  = await fetch('https://open.er-api.com/v6/latest/TWD');
    const data = await res.json();
    if (data.result !== 'success') throw new Error('API 回傳失敗');
    Object.keys(FX_META).forEach(code => {
      if (data.rates[code]) fxRates[code] = 1 / data.rates[code];
    });
    const now = new Date();
    fxUpdated = `${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,'0')}-${String(now.getDate()).padStart(2,'0')} ${String(now.getHours()).padStart(2,'0')}:${String(now.getMinutes()).padStart(2,'0')}`;
    saveFx();
    renderFx();
  } catch(e) {
    alert('匯率更新失敗，請稍後再試');
    console.warn('[FX]', e.message);
  } finally {
    if (btn) btn.textContent = '🔄 更新匯率';
  }
}

function openFxModal() {
  document.getElementById('fx-code').value    = 'JPY';
  document.getElementById('fx-amount').value  = '';
  document.getElementById('fx-buy-rate').value = '';
  document.getElementById('fx-note').value    = '';
  document.getElementById('fx-date').value    = new Date().toISOString().slice(0, 10);
  setFxModalType('buy');
  document.getElementById('fx-overlay').classList.remove('hidden');
  document.getElementById('fx-amount').focus();
}

function setFxModalType(type) {
  document.getElementById('fx-modal-type').value = type;
  document.getElementById('fx-type-buy').classList.toggle('active', type === 'buy');
  document.getElementById('fx-type-spend').classList.toggle('active', type === 'spend');
  document.getElementById('fx-amount-label').textContent = type === 'buy' ? '買入金額（外幣）' : '使用金額（外幣）';
  document.getElementById('fx-rate-group').style.display = type === 'buy' ? '' : 'none';
  document.getElementById('fx-note-group').style.display = type === 'spend' ? '' : 'none';
}

function closeFxModal() {
  document.getElementById('fx-overlay').classList.add('hidden');
}

function confirmFxModal() {
  const code    = document.getElementById('fx-code').value;
  const amount  = parseFloat(document.getElementById('fx-amount').value);
  const buyRate = parseFloat(document.getElementById('fx-buy-rate').value) || null;
  const date    = document.getElementById('fx-date').value;
  const note    = document.getElementById('fx-note').value.trim();
  const type    = document.getElementById('fx-modal-type').value || 'buy';
  if (!amount || amount <= 0) { alert('請輸入有效金額'); return; }
  if (!date) { alert('請選擇日期'); return; }

  if (type === 'spend') {
    // 使用外幣：從持倉扣除
    const h = fxHoldings.find(x => x.code === code);
    if (!h || h.amount < amount - 0.0001) {
      alert(`持有 ${code} 不足（目前 ${h ? fmtFxAmt(code, h.amount) : '0'}），無法記錄花費`);
      return;
    }
    fxTxs.push({ id: uid(), date, code, amount, type: 'spend', note });
    h.amount -= amount;
    if (h.amount < 0.001) fxHoldings = fxHoldings.filter(x => x.code !== code);
  } else {
    // 買入：新增記錄，更新持倉加權均價
    const twdCost = (buyRate && amount) ? Math.round(amount * buyRate) : null;
    fxTxs.push({ id: uid(), date, code, amount, buyRate, twdCost, type: 'buy' });
    const existing = fxHoldings.find(h => h.code === code);
    if (existing) {
      if (buyRate != null && existing.avgBuyRate != null) {
        existing.avgBuyRate = (existing.avgBuyRate * existing.amount + buyRate * amount) / (existing.amount + amount);
      } else if (buyRate != null && existing.avgBuyRate == null) {
        existing.avgBuyRate = buyRate * amount / (existing.amount + amount);
      }
      existing.amount += amount;
    } else {
      fxHoldings.push({ id: uid(), code, amount, avgBuyRate: buyRate });
    }
  }

  saveFx();
  closeFxModal();
  renderFx();
}

function deleteFxTx(id) {
  const tx = fxTxs.find(t => t.id === id);
  if (!tx) return;
  const isSpend = (tx.type || 'buy') === 'spend';
  if (!confirm(`確定刪除這筆 ${tx.code} ${isSpend ? '使用' : '買入'}記錄？`)) return;
  fxTxs = fxTxs.filter(t => t.id !== id);
  const h = fxHoldings.find(x => x.code === tx.code);
  if (isSpend) {
    // 刪除使用記錄 → 還原持倉金額
    if (h) { h.amount += tx.amount; }
    else    { fxHoldings.push({ id: uid(), code: tx.code, amount: tx.amount, avgBuyRate: null }); }
  } else {
    // 刪除買入記錄 → 從持倉扣回（均價不反算）
    if (h) {
      h.amount = Math.max(0, h.amount - tx.amount);
      if (h.amount < 0.001) fxHoldings = fxHoldings.filter(x => x.code !== tx.code);
    }
  }
  saveFx();
  renderFx();
}

function deleteFxHolding(id) {
  const h = fxHoldings.find(x => x.id === id);
  if (!h) return;
  const meta = FX_META[h.code] || { name: h.code };
  if (!confirm(`確定刪除 ${meta.name}（${h.code}）的持倉？買入記錄將保留。`)) return;
  fxHoldings = fxHoldings.filter(x => x.id !== id);
  saveFx();
  renderFx();
}

// ══════════════════════════════════════════════
// ── 股息再投入（DRIP）─────────────────────────
// ══════════════════════════════════════════════
// fin_drip: [{id, date, sourceCode, divAmount, targetCode, targetName, shares, price, fee, note}]

const DRIP_STOCKS = {
  '0050':   '元大台灣50',
  '0056':   '元大高股息',
  '006208': '富邦台50',
  '00878':  '國泰永續高股息',
  '00918':  '大華優利高填息30',
  '009816': '凱基台灣TOP50',
};

let dripRecords = load('fin_drip', []);

function saveDrip() {
  save('fin_drip', dripRecords);
  localStorage.setItem('fin_last_modified', Date.now());
  cloudSave();
}

function initDripData() {
  if (load('fin_drip_imported_v1', false)) return;
  if (dripRecords.length === 0) {
    dripRecords = [
      { id: uid(), date: '2026-07-16', sourceCode: '00918', divAmount: null,
        targetCode: '0050', shares: 50, price: 105.7, fee: 4, note: '00918 Q2 配息再投入' },
      { id: uid(), date: '2026-08-12', sourceCode: '0050',  divAmount: null,
        targetCode: '0050', shares: 64, price: 105.6, fee: 4, note: '0050+0056 Q3 配息再投入' },
    ];
    saveDrip();
  }
  save('fin_drip_imported_v1', true);
}

function migrateDripTxNotes() {
  if (load('fin_drip_tx_note_v3', false)) return;
  // 比對條件：日期 + 股票代號（放寬，避免數值格式差異導致找不到）
  const targets = [
    { date: '2026-07-16', code: '0050' },
    { date: '2026-08-12', code: '0050' },
  ];
  let changed = false;
  targets.forEach(t => {
    // 找同日期同股票的 buy 或 reinvest 交易（可能不只一筆，取第一筆）
    const tx = stockTxs.find(x =>
      x.date === t.date && x.code === t.code &&
      (x.type === 'buy' || x.type === 'reinvest')
    );
    if (tx) {
      if (!tx.note?.includes('♻️ DRIP')) {
        tx.note = (tx.note ? tx.note + '｜' : '') + '♻️ DRIP';
      }
      tx.type = 'reinvest';
      changed = true;
    }
  });
  if (changed) persistStock();
  save('fin_drip_tx_note_v3', true);
}

function renderDrip() {
  const rowsEl    = document.getElementById('drip-rows');
  const sumEl     = document.getElementById('drip-summary-rows');
  const totalEl   = document.getElementById('drip-total-cost');
  const valueEl   = document.getElementById('drip-current-value');
  const annualEl  = document.getElementById('drip-est-annual');
  if (!rowsEl) return;

  const sorted = [...dripRecords].sort((a, b) => b.date.localeCompare(a.date));

  // ── 記錄表格
  rowsEl.innerHTML = sorted.map(r => {
    const totalCost = Math.round(r.shares * r.price + (r.fee || 0));
    const srcName   = DRIP_STOCKS[r.sourceCode] || r.sourceCode;
    const tgtName   = DRIP_STOCKS[r.targetCode] || r.targetCode;
    return `<div class="drip-row">
      <span style="color:var(--text2)">${r.date}</span>
      <span><span class="drip-badge">${r.sourceCode}</span> <span style="font-size:11px;color:var(--text3)">${srcName}</span></span>
      <span style="text-align:right">${r.divAmount ? '$' + fmt(r.divAmount) : '—'}</span>
      <span><span class="drip-badge">${r.targetCode}</span> <span style="font-size:11px;color:var(--text3)">${tgtName}</span></span>
      <span style="text-align:right;font-weight:600">${r.shares} 股</span>
      <span style="text-align:right;color:var(--text2)">$${r.price}</span>
      <span style="text-align:right;font-weight:700;color:var(--income-fg)">$${fmt(totalCost)}</span>
      <div style="text-align:right"><button class="icon-btn" onclick="deleteDripRecord('${r.id}')">🗑️</button></div>
    </div>`;
  }).join('') || '<div style="color:var(--text3);font-size:13px;padding:12px 4px">尚無再投入記錄</div>';

  // ── 各股累計統計
  const byTarget = {};
  let grandCost = 0;
  dripRecords.forEach(r => {
    const cost = Math.round(r.shares * r.price + (r.fee || 0));
    grandCost += cost;
    if (!byTarget[r.targetCode]) byTarget[r.targetCode] = { shares: 0, cost: 0, name: DRIP_STOCKS[r.targetCode] || r.targetCode };
    byTarget[r.targetCode].shares += r.shares;
    byTarget[r.targetCode].cost   += cost;
  });

  // 估算市值與年配息（用 prices.js 資料）；計算持倉總股數（買入合計）
  let estCurrentValue = 0, estAnnual = 0, hasPrice = false;
  const stockDivs = load('fin_stock_dividends_v3', {});
  const totalSharesByCode = {};
  (stockTxs || []).forEach(t => {
    if (!totalSharesByCode[t.code]) totalSharesByCode[t.code] = 0;
    totalSharesByCode[t.code] += (t.type === 'buy' || t.type === 'reinvest') ? t.shares : -t.shares;
  });

  if (sumEl) {
    sumEl.innerHTML = `<div class="drip-sum-head"><span>股票</span><span style="text-align:right">DRIP 股數</span><span style="text-align:right">累計成本</span><span style="text-align:right">估算現值</span><span style="text-align:right">估算年配息</span><span style="text-align:right">持倉佔比</span></div>` +
      Object.entries(byTarget).map(([code, d]) => {
        const curPrice   = (window.STOCK_PRICES || {})[code] || null;
        const divInfo    = stockDivs[code] || null;
        const curVal     = curPrice ? Math.round(d.shares * curPrice) : null;
        const annDiv     = divInfo ? Math.round(d.shares * divInfo.lastDiv * divInfo.timesPerYear) : null;
        const totalShares = totalSharesByCode[code] || null;
        const pct        = totalShares ? (d.shares / totalShares * 100).toFixed(1) + '%' : '—';
        const pctColor   = totalShares ? (d.shares / totalShares >= 0.05 ? 'var(--income-fg)' : 'var(--text2)') : 'var(--text3)';
        if (curVal)  { estCurrentValue += curVal;  hasPrice = true; }
        if (annDiv)  { estAnnual += annDiv; }
        return `<div class="drip-sum-row">
          <span><strong>${code}</strong> <span style="font-size:11px;color:var(--text3)">${d.name}</span></span>
          <span style="text-align:right;font-weight:600">${d.shares} 股 <span style="font-size:11px;color:var(--text3)">/ ${totalShares ? totalShares + '股' : '?'}</span></span>
          <span style="text-align:right">$${fmt(d.cost)}</span>
          <span style="text-align:right;color:var(--income-fg)">${curVal ? '$' + fmt(curVal) : '—'}</span>
          <span style="text-align:right;color:#1565c0">${annDiv ? '$' + fmt(annDiv) : '—'}</span>
          <span style="text-align:right;font-weight:700;color:${pctColor}">${pct}</span>
        </div>`;
      }).join('') || '<div style="color:var(--text3);font-size:13px;padding:8px 12px">尚無記錄</div>';
  }

  if (totalEl) totalEl.textContent = grandCost ? '$' + fmt(grandCost) : '$0';
  if (valueEl) valueEl.textContent = hasPrice ? '$' + fmt(estCurrentValue) : '—';
  if (annualEl) annualEl.textContent = estAnnual ? '$' + fmt(estAnnual) : '—';

  // ── DRIP 效益分析（現金投入法 vs 會計成本法）
  const analysisEl = document.getElementById('drip-analysis-rows');
  if (analysisEl) {
    const reinvestCodes = new Set(stockTxs.filter(t => t.type === 'reinvest').map(t => t.code));
    if (reinvestCodes.size === 0) {
      analysisEl.innerHTML = '<div style="color:var(--text3);font-size:13px;padding:8px 0">尚無再投入記錄，無法比較</div>';
    } else {
      const hB = calcHoldings();        // 現金投入法（App 目前採用）
      const hA = calcHoldingsMethodA(); // 會計成本法
      analysisEl.innerHTML =
        `<div class="drip-analysis-head">
          <span>股票</span>
          <span style="text-align:right">均價（現金）</span>
          <span style="text-align:right">均價（會計）</span>
          <span style="text-align:right">均價差</span>
          <span style="text-align:right">報酬率（現金）</span>
          <span style="text-align:right">報酬率（會計）</span>
        </div>` +
        [...reinvestCodes].filter(code => hB[code] && hA[code]).map(code => {
          const b = hB[code], a = hA[code];
          const avgB = b.totalCost / b.shares;
          const avgA = a.totalCost / a.shares;
          const diff = avgA - avgB;
          const cur  = parseFloat(stockPrices[code] || 0);
          const retB = cur && b.totalCost > 0 ? (cur * b.shares - b.totalCost) / b.totalCost * 100 : null;
          const retA = cur && a.totalCost > 0 ? (cur * a.shares - a.totalCost) / a.totalCost * 100 : null;
          const retDiff = retB !== null && retA !== null ? retB - retA : null;
          return `<div class="drip-analysis-row">
            <span><strong>${code}</strong> <span style="font-size:11px;color:var(--text3)">${esc(b.name)}</span></span>
            <span style="text-align:right;font-weight:600">$${avgB.toFixed(2)}</span>
            <span style="text-align:right;color:var(--text2)">$${avgA.toFixed(2)}</span>
            <span style="text-align:right;color:var(--income-fg);font-weight:700">-$${diff.toFixed(2)}</span>
            <span style="text-align:right;font-weight:600;color:${retB>=0?'var(--income-fg)':'var(--exp-fg)'}">${retB !== null ? (retB>=0?'+':'')+retB.toFixed(2)+'%' : '—'}</span>
            <span style="text-align:right;color:var(--text2)">${retA !== null ? (retA>=0?'+':'')+retA.toFixed(2)+'%' : '—'}${retDiff!==null?' <span style="font-size:11px;color:var(--income-fg)">(+'+retDiff.toFixed(2)+'%)</span>':''}</span>
          </div>`;
        }).join('');
    }
  }

  // ── 本金回收率（方案三：歷史現金投入為固定分母，三條回收線）
  const recoveryEl = document.getElementById('drip-recovery-rows');
  if (recoveryEl) {
    const histInv    = calcHistoricalInvested(); // 歷史現金投入（永久固定）
    const holdings   = calcHoldings();
    const realized   = calcRealizedPnl();
    const divInfoAll = load('fin_stock_dividends_v3', {});

    // 累計股息（按股票代號）
    const divByCode = {};
    dividends.forEach(d => { divByCode[d.code] = (divByCode[d.code] || 0) + d.total; });

    // 已實現損益（按股票代號）
    const gainByCode = {};
    realized.forEach(r => { gainByCode[r.code] = (gainByCode[r.code] || 0) + r.pnl; });

    // 合併所有有投入記錄的代號（含已清倉）
    const allCodes = new Set([...Object.keys(histInv), ...Object.keys(holdings)]);

    const rows = [...allCodes]
      .filter(code => histInv[code] > 0)
      .map(code => {
        const invested   = histInv[code];
        const divRec     = divByCode[code]  || 0;
        const gainRec    = gainByCode[code] || 0;
        const totalRec   = divRec + gainRec;
        const divRate    = divRec  / invested * 100;
        const gainRate   = gainRec / invested * 100;
        const totalRate  = totalRec / invested * 100;
        const h          = holdings[code];
        const name       = h ? h.name : (stockTxs.find(t => t.code === code)?.name || code);
        const divInfo    = divInfoAll[code] || (window.STOCK_DIVIDENDS || {})[code] || null;
        const curShares  = h ? h.shares : 0;
        const annualDiv  = divInfo && curShares ? Math.round(curShares * divInfo.lastDiv * divInfo.timesPerYear) : null;
        const annualRate = annualDiv ? annualDiv / invested * 100 : null;
        const yearsLeft  = annualRate && totalRate < 100 ? (100 - totalRate) / annualRate : null;
        return { code, name, invested, divRec, gainRec, totalRec, divRate, gainRate, totalRate, annualRate, yearsLeft, cleared: !h };
      })
      .sort((a, b) => b.totalRate - a.totalRate);

    if (!rows.length) {
      recoveryEl.innerHTML = '<div style="color:var(--text3);font-size:13px;padding:8px 0">尚無買入記錄</div>';
    } else {
      recoveryEl.innerHTML =
        `<div class="drip-recovery-head">
          <span>股票</span>
          <span style="text-align:right">歷史投入</span>
          <span>回收進度 <span style="font-weight:400;font-size:10px">🔵股息 🟢資本利得</span></span>
          <span style="text-align:right">股息回收</span>
          <span style="text-align:right">資本利得</span>
          <span style="text-align:right">總回收率</span>
        </div>` +
        rows.map(r => {
          const divPct  = Math.min(r.divRate,  100);
          const gainPct = Math.min(r.gainRate, Math.max(0, 100 - divPct));
          const totalPct = Math.min(r.totalRate, 100);
          const yearsStr = r.yearsLeft !== null
            ? (r.yearsLeft < 1 ? '< 1 年' : r.yearsLeft.toFixed(1) + ' 年')
            : (r.totalRate >= 100 ? '✅ 已回本' : '—');
          const totalColor = r.totalRate >= 100 ? '#10b981' : r.totalRate >= 30 ? '#3b82f6' : 'var(--text2)';
          return `<div class="drip-recovery-row${r.cleared ? ' drip-recovery-cleared' : ''}">
            <span>
              <strong>${r.code}</strong>
              <span style="font-size:11px;color:var(--text3)"> ${esc(r.name)}</span>
              ${r.cleared ? '<span class="non-div-badge" style="font-size:10px;margin-left:4px">已清倉</span>' : ''}
            </span>
            <span style="text-align:right;color:var(--text2)">$${fmt(Math.round(r.invested))}</span>
            <span>
              <div style="display:flex;align-items:center;gap:6px">
                <div style="flex:1;height:8px;background:var(--bg2);border-radius:4px;overflow:hidden;display:flex">
                  <div style="height:100%;width:${divPct.toFixed(1)}%;background:#3b82f6;transition:width .4s"></div>
                  <div style="height:100%;width:${gainPct.toFixed(1)}%;background:#10b981;transition:width .4s"></div>
                </div>
                <span style="font-size:12px;font-weight:700;color:${totalColor};min-width:42px">${r.totalRate.toFixed(1)}%</span>
              </div>
              <div style="font-size:10px;color:var(--text3);margin-top:2px">
                ${r.annualRate ? '年回收速度 ' + r.annualRate.toFixed(1) + '%　預估回本 ' + yearsStr : yearsStr}
              </div>
            </span>
            <span style="text-align:right;color:#3b82f6;font-weight:600">${r.divRate.toFixed(1)}%<br><span style="font-size:11px;font-weight:400;color:var(--text3)">$${fmt(r.divRec)}</span></span>
            <span style="text-align:right;color:#10b981;font-weight:600">${r.gainRate > 0 ? r.gainRate.toFixed(1)+'%' : '—'}<br><span style="font-size:11px;font-weight:400;color:var(--text3)">${r.gainRec > 0 ? '$'+fmt(Math.round(r.gainRec)) : ''}</span></span>
            <span style="text-align:right;font-weight:700;font-size:15px;color:${totalColor}">${r.totalRate.toFixed(1)}%</span>
          </div>`;
        }).join('');
    }
  }
}

function openDripModal() {
  document.getElementById('drip-date').value      = new Date().toISOString().slice(0, 10);
  document.getElementById('drip-div-amount').value = '';
  document.getElementById('drip-shares').value    = '';
  document.getElementById('drip-price').value     = '';
  document.getElementById('drip-fee').value       = '0';
  document.getElementById('drip-note').value      = '';
  document.getElementById('drip-cost-preview').textContent = '—';
  document.getElementById('drip-overlay').classList.remove('hidden');
  document.getElementById('drip-div-amount').focus();
}

function closeDripModal() {
  document.getElementById('drip-overlay').classList.add('hidden');
}

function calcDripCost() {
  const shares = parseFloat(document.getElementById('drip-shares').value) || 0;
  const price  = parseFloat(document.getElementById('drip-price').value) || 0;
  const fee    = parseFloat(document.getElementById('drip-fee').value) || 0;
  const el     = document.getElementById('drip-cost-preview');
  if (shares && price) {
    el.textContent = '$' + fmt(Math.round(shares * price + fee));
  } else {
    el.textContent = '—';
  }
}

function confirmDripModal() {
  const date      = document.getElementById('drip-date').value;
  const sourceCode = document.getElementById('drip-source').value;
  const divAmount = parseFloat(document.getElementById('drip-div-amount').value) || null;
  const targetCode = document.getElementById('drip-target').value;
  const shares    = parseFloat(document.getElementById('drip-shares').value);
  const price     = parseFloat(document.getElementById('drip-price').value);
  const fee       = parseFloat(document.getElementById('drip-fee').value) || 0;
  const note      = document.getElementById('drip-note').value.trim();

  if (!date)   { alert('請選擇日期'); return; }
  if (!shares || shares <= 0) { alert('請輸入買入股數'); return; }
  if (!price || price <= 0)   { alert('請輸入買入價格'); return; }

  const dripId = uid();
  dripRecords.push({ id: dripId, date, sourceCode, divAmount, targetCode, shares, price, fee, note });
  saveDrip();

  // 同步寫入股票交易紀錄
  const targetName = DRIP_STOCKS[targetCode] || targetCode;
  const txNote = (note ? note + '｜' : '') + '♻️ DRIP';
  stockTxs.push({ id: uid(), type: 'reinvest', code: targetCode, name: targetName, shares, price, fee, date, note: txNote });
  persistStock();
  renderInvest();

  closeDripModal();
  renderDrip();
}

function deleteDripRecord(id) {
  const r = dripRecords.find(x => x.id === id);
  if (!r) return;
  const name = DRIP_STOCKS[r.targetCode] || r.targetCode;
  if (!confirm(`確定刪除這筆 ${name} 再投入記錄？`)) return;
  dripRecords = dripRecords.filter(x => x.id !== id);
  saveDrip();
  renderDrip();
}
