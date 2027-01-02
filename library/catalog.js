const packages={month:['月卡','9.90','1 个月',5],quarter:['季卡','24.90','3 个月',10],year:['创始年卡','49.90','1 年',20]}
const wechat=/MicroMessenger/i.test(navigator.userAgent)
const cashier='https://zz-physics-checkout.pages.dev/#vip/'
const coursePath=slug=>slug+'.html'
const thumbPath='/thumbs/lab'
const planPath=key=>(wechat?'?checkout=':cashier)+key
const topics={
 basic:['直流发电机','逐帧前进、调速与反转、关键角度、多视角、电流图像、换向器特写、专注演示','电刷 半环 中性面 转速调节 反向转动 电流方向 感应电流 脉动直流 切割磁感线 线圈 发电机原理 前进15° 直流电'],
 motor:['电动机','正电荷、旋转、摩擦和空气阻力、转子和定子、断电与换向器演示','电机 马达 安培力 电流方向 电动机原理 平衡位置 惯性 通电导线 磁场方向 线圈连续转动'],
 magnet:['条形磁铁','3D 空间磁感线、竖直纸面、纸面交点、自动旋转、磁感线层数','三维磁场 3D磁场 条形磁体 磁场方向 水平剖面 磁极 南极 北极 磁力线 磁感线方向'],
 ac:['交流发电机','自动旋转、速度方向、感应电流、中性面','交变电流 交流电 电磁感应 双环 电刷 切割磁感线 感应电动势 线圈 交流发电机原理 电流方向'],
 charger:['充电器整流电路','切换 5 V、9 V、20 V 输出，比较不同电压档位','整流桥 整流器 全波整流 交流电 直流电 手机充电器 二极管 电流方向']
}
const plans=Object.entries(packages).map(([key,[title,amount,term,count]])=>
 '<a class="option" href="'+planPath(key)+'"><strong>'+title+'</strong><span class="price">¥'+amount+'</span><span>'+term+'</span><span>离线 '+count+' 份/月</span><b>选择 →</b></a>'
).join('')
const vipStart=`<style>#checkout{max-width:640px;margin:auto;overflow-wrap:anywhere}#checkout img{max-width:100%;height:auto}#checkout .btn{margin:12px 0}#checkout code{word-break:break-all}</style><article class="viphead"><div><h1>选择会员卡</h1><p>解锁高级演示，每月可下载离线版。</p><p>一次付费，到期不自动续费。</p></div><a class="soft" href="${planPath('return')}">已是会员？登录使用 →</a></article><div class="cards plan">${plans}</div>`
const benefits=`<article class="compare"><h2>VIP 能解锁什么？</h2><p>课件库的三维实验可免费调参、旋转模型和观察读数。VIP 教学开放分步探究、实验记录与课堂挑战。VIP 可下载单份离线课件，与原有专题共用每月额度，在线使用不扣份数。</p><div class="features">${Object.entries(topics).map(([slug,[title,desc]])=>'<a href="'+coursePath(slug)+'"><strong>'+title+'</strong><span>'+desc+'</span></a>').join('')}</div><div class="terms"><strong>离线授权怎么算？</strong><p>月卡每月 5 份，季卡每月 10 份，年卡每月 20 份。每月 1 日按北京时间重置额度。首次授权占 1 份，同一版本重复下载不占额度。已授权版本在会员到期后仍可使用。</p><p>已买断的课件可继续使用，无需再开会员。</p><a class="link" href="?checkout=account">查看我的课件 →</a></div></article>`
const parts={
vip:vipStart+benefits,
pay:`<article class="access"><small>教师个人版</small><h1>我的课件</h1><p>用购买时的邮箱登录，查看会员、下载课件或发送到邮箱。</p><a class="btn" href="?checkout=account">邮箱登录 →</a>　<a href="#product" class="link">免费演示</a></article>`,
help:`<article><h1>使用帮助</h1><details open><summary>怎样免费演示？</summary><p>在<a class="link" href="#product">课件库</a>中，标有“免费 + VIP”的专题可直接演示。按编号、名称或知识点搜索，按 / 可快速定位搜索框。选择实验后点「免费演示」即可操作。点击「VIP 教学」可使用记录和课堂挑战。「VIP 下载」可保存单个 HTML 文件，确认前会显示已用额度和总额度。带锁功能可以查看介绍和会员卡，点「×」继续免费演示。</p></details><details open><summary>如何开通会员？</summary><p>选择<a class="link" href="#vip">会员卡</a>，用邮箱验证码登录，再用支付宝付款。在微信中请先按提示用手机浏览器打开。</p></details><details open><summary>付款后仍显示锁？</summary><p>回到付款页核验权益，或用同一邮箱登录<a class="link" href="?checkout=account">我的课件</a>。从会员课件库打开演示，无需重复购买。</p></details><details open><summary>怎么下载或发送到邮箱？</summary><p>在「我的课件」点「下载」或「授权下载」。下载后可发送到注册邮箱，也可更换本次收件地址。用电脑浏览器打开 HTML 附件即可离线演示。</p></details></article>`
}
const paths=['M3 10 12 3l9 7v11h-7v-7h-4v7H3Z','M2 5l6 6 4-8 4 8 6-6-3 14H5Z','M3 3h7v7H3ZM14 3h7v7h-7ZM3 14h7v7H3ZM14 14h7v7h-7Z','M3 5h18v14H3ZM10 9l5 3-5 3Z','M9 9a3 3 0 1 1 4 3q-1 1-1 2m0 3h.01M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0','M17 17l5 5M18 10a8 8 0 1 1-16 0 8 8 0 1 1 16 0','M4 21a8 7 0 0 1 16 0M16 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0','M5 19 19 5M6 5h13v13','M6 4v16l13-8Z']
const icon=n=>'<svg width="20" height="20" viewBox="0 0 24 24" fill="'+(n===8?'currentColor':'none')+'" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+paths[n]+'"/></svg>'
const pages=['home','vip','product','pay','help']
document.querySelector('aside').innerHTML='<a href="#product" class="brand"><svg viewBox="0 0 40 40"><g stroke="#24e1c1" stroke-width="2.5" fill="none"><ellipse cx="20" cy="20" rx="18" ry="7" transform="rotate(42 20 20)"/><ellipse cx="20" cy="20" rx="18" ry="7" transform="rotate(-42 20 20)"/></g><circle cx="20" cy="20" r="4" fill="#ffdc91"/></svg>张专注物理</a><nav>'+['首页','VIP 会员','课件库','我的课件','使用帮助'].map((x,i)=>i===0?'<a href="https://www.zhangzhuanzhu.com/">'+icon(0)+'官网首页</a>':(i===4?'<hr>':'')+'<a href="#'+pages[i]+'">'+icon(i)+x+'</a>').join('')+'</nav><a class="out" href="https://www.zhangzhuanzhu.com/">'+icon(7)+'返回官网</a>'
document.querySelector('.top').innerHTML='<form class="search">'+icon(5)+'<input id="query" type="search" aria-label="搜索课件" placeholder="搜索编号、课件或知识点" maxlength="64" enterkeyhint="search"><button type="button" aria-label="清空搜索" id="clearQuery" hidden>×</button></form><div class="row"><a class="gold" href="#vip">'+icon(1)+'会员权益</a><a class="account" href="#pay" aria-label="我的课件">'+icon(6)+'<span>我的课件</span></a></div>'
const books=[
 ['直流发电机',1,'初中','电磁感应','线圈转过半周，外电路电流为何不反向？','basic'],
 ['电动机',2,'初中','磁场对电流的作用','接通电路，观察线圈受力和转动方向。','motor'],
 ['条形磁铁',0,'初中','磁场与磁感线','旋转模型，观察磁感线如何穿过纸面。','magnet'],
 ['交流发电机',4,'高中','交变电流','对照线圈位置，观察交变电流如何产生。','ac'],
 ['充电器整流电路',3,'高中','桥式整流','切换电源方向，观察二极管如何改变电流路径。','charger']]
let grade=0
const courses=[[1,1,"0.开启科学探索之旅","单摆的周期","改摆长、摆幅和摆球质量，多次计时，限定小摆角","八上 "],[2,1,"1.机械运动","测量小车运动的速度","调斜面和计时点，比较全程与分段平均速度","八上 图 1.4-2"],[3,1,"2.声现象","真空罩中的闹钟","逐步抽气与放气，对比铃锤运动和声音变化","八上 图 2.1-4"],[4,1,"2.声现象","钢尺伸出长度与音调","固定初始拨动幅度，改伸出长度，慢放振动并对照频率","八上 图 2.2-2"],[5,1,"3.物态变化","海波和石蜡的熔化","同步观察固液状态和温度曲线，比较有无熔化平台","八上 图 3.2-2"],[6,1,"3.物态变化","水沸腾前后的温度变化","调火力，记录气泡和温度；同一气压下比较沸腾前后","八上 图 3.3-2"],[7,1,"4.光现象","小孔成像","改物距、屏距和孔径，追踪上下两点的光线与倒像","八上 图 4.1-7"],[8,1,"4.光现象","探究光的反射定律","改入射角，折转纸板，分辨反射光路和板上亮线","八上 图 4.2-3、4"],[9,1,"4.光现象","探究平面镜成像的特点","移动替代蜡烛，重合后记录两侧垂直距离并比较高度","八上 图 4.3-2"],[10,1,"4.光现象","光的折射","改入射角、交换介质，跟踪折射角并逆转光路","八上 图 4.4-2"],[11,1,"4.光现象","光的色散","转动三棱镜，在屏上分辨不同色光的偏折","八上 图 4.5-1"],[12,1,"5.透镜及其应用","凸透镜和凹透镜对光的作用","切换镜片与焦距，显示真实光线和反向延长线","八上 图 5.1-5、6"],[13,1,"5.透镜及其应用","探究凸透镜成像的规律","拖动物体跨过焦点和二倍焦距，比较像的性质","八上 图 5.3-2"],[14,1,"5.透镜及其应用","近视和远视的矫正","改眼轴与镜片，观察焦点相对视网膜的位置","八上 图 5.4-3、4"],[15,1,"5.透镜及其应用","制作望远镜","选择物镜与目镜，调镜筒长度，对比放大和清晰度","八上 图 5.5-2"],[16,1,"6.质量与密度","物质质量与体积的关系","换物质和体积，绘制质量与体积关系图并比较斜率","八上 图 6.2-2"],[17,1,"6.质量与密度","测量盐水的密度","称量倒出前后总质量，读量筒，分析残留的影响","八上 图 6.3-2"],[18,1,"6.质量与密度","测量小石块的密度","先称量再排水，比较未浸没和气泡造成的偏差","八上 图 6.3-3"],[19,2,"1.力","重力与质量的关系","逐次加挂钩码，绘制重力与质量图像","八下 图 7.3-2、3"],[20,2,"2.运动和力","阻力对物体运动的影响","同高释放，换水平面，比较停车距离并推理无阻力情形","八下 图 8.1-2"],[21,2,"2.运动和力","二力平衡的条件","调两力大小、方向和作用线，观察平动和转动","八下 图 8.2-3"],[22,2,"2.运动和力","滑动摩擦力的影响因素","改压力和粗糙程度，只有匀速拉动时才用拉力读数推算","八下 图 8.3-4"],[23,2,"2.运动和力","同一直线上二力的合成","拖动同向或反向的力，以相同伸长量比较等效合力","八下 图 8.4-2、3"],[24,2,"3.压强","压力与受力面积对海绵形变的影响","改砝码或翻转小桌，分组比较压强和凹陷","八下 图 9.1-3"],[25,2,"3.压强","液体压强的影响因素","调探头深度、方向和液体密度，读U形管液面差","八下 图 9.2-2"],[26,2,"3.压强","连通器","改容器形状与注水量，观察同种液体静止后的液面","八下 图 9.2-5"],[27,2,"3.压强","大气压的测量","倾斜玻璃管或改变气压，比较液柱长度与竖直高度","八下 图 9.3-3"],[28,2,"3.压强","制作简易活塞式抽水机","推拉活塞，剖视阀门开闭、压强差和水流","八下 图 9.4-2"],[29,2,"3.压强","气体压强与流速","改管径与流量，对比三处传感器读数","八下 图 9.5-4"],[30,2,"4.浮力","浮力大小的影响因素","独立改变排液体积、液体密度和浸没后的深度","八下 图 10.1-5"],[31,2,"4.浮力","浮力与排开液体重力的关系","收集溢水，比较两组称量差，验证阿基米德原理","八下 图 10.2-2"],[32,2,"4.浮力","鸡蛋在水和盐水中的浮沉","调盐水密度，观察沉底、悬浮和漂浮","八下 图 10.3-2"],[33,2,"4.浮力","制作微型密度计","调配重，放入不同液体，标定非均匀刻度","八下 图 10.4-2"],[34,2,"5.功和机械能","动能大小的影响因素","改钢球质量和释放高度，比较木块移动距离","八下 图 11.3-2"],[35,2,"5.功和机械能","滚摆和摆球的机械能转化","逐帧查看位置、速度和能量条，比较有无损耗","八下 图 11.4-3"],[36,2,"6.简单机械","杠杆平衡条件","拖动钩码和支点，改变拉力方向，标出垂直力臂","八下 图 12.1-3"],[37,2,"6.简单机械","定滑轮和动滑轮的特点","换装滑轮，比较拉力、方向与绳端位移","八下 图 12.3-4"],[38,2,"6.简单机械","测量滑轮组的机械效率","改绕绳方式、动滑轮重和负载，比较有用功与总功","八下 图 12.4-2"],[39,3,"1.内能","比较不同物质吸收热量的情况","同质量同功率加热水和油，比较温升和升温曲线","九全 图 13.1-2、3"],[40,3,"1.内能","气体扩散","抽开隔板，切换宏观颜色和微观粒子视图","九全 图 13.2-3"],[41,3,"1.内能","温度与扩散快慢","同时向冷热水中滴墨水，比较扩散范围，说明对流影响","九全 "],[42,3,"1.内能","做功改变空气的内能","快速压缩或膨胀，联动活塞、温度与粒子运动","九全 图 13.3-5"],[43,3,"2.内能的利用","四冲程汽油机","转曲轴，联动进排气门、活塞和气体状态","九全 图 14.2-5"],[44,3,"3.电流和电路","电荷间的相互作用","切换带电种类，观察吸引和排斥","九全 图 15.1-2"],[45,3,"3.电流和电路","小灯泡被短路","增加旁路，对比灯泡状态和电流路径，仅模拟","九全 图 15.2-8"],[46,3,"3.电流和电路","连接串联电路和并联电路","拖线搭建两种电路，测试干路和支路开关","九全 图 15.3-3、4"],[47,3,"3.电流和电路","用电流表测量电流","选接线柱和量程，串入不同位置，判断误接和读数","九全 图 15.4-3、5"],[48,3,"3.电流和电路","串联电路中各处电流的关系","移动电流表，换用不同灯泡，记录三点读数","九全 图 15.5-2"],[49,3,"3.电流和电路","并联电路干路与支路电流的关系","改支路负载，验证干路电流等于各支路电流之和","九全 图 15.5-3"],[50,3,"4.电压与电阻","用电压表测量电压","跨接不同元件，辨认极性、量程和示数","九全 图 16.1-5"],[51,3,"4.电压与电阻","串联用电器电压与电源电压的关系","改变两负载，逐个测量和求和","九全 图 16.2-2"],[52,3,"4.电压与电阻","并联支路电压与电源电压的关系","改支路电阻，对比各支路两端电压","九全 图 16.2-4"],[53,3,"4.电压与电阻","影响导体电阻大小的因素","控制温度，分别改变材料、长度和横截面积","九全 图 16.3-4"],[54,3,"4.电压与电阻","练习使用滑动变阻器","选择接线柱并移动滑片，高亮接入电路的电阻丝","九全 图 16.4-3"],[55,3,"5.欧姆定律","电阻一定时电流与电压的关系","调滑片并采样，绘制电流与电压关系图","九全 图 17.1-1"],[56,3,"5.欧姆定律","电压一定时电流与电阻的关系","换电阻后重新调到目标电压，未控制变量时提示","九全 图 17.1-5"],[57,3,"5.欧姆定律","用电流表和电压表测量电阻","多次测量定值电阻，检查接线并比较计算值","九全 图 17.3-2"],[58,3,"5.欧姆定律","测量小灯泡电阻","改灯泡两端电压，比较不同发光状态下的电阻","九全 图 17.3-2"],[59,3,"6.电功率","小灯泡电功率随电压变化","改实际电压，同步显示电流、功率和亮度","九全 图 18.2-4"],[60,3,"6.电功率","电热与电阻的关系","保持电流和时间相同，比较两侧U形管液面变化","九全 图 18.4-2"],[61,3,"6.电功率","电热与电流的关系","改变分流条件，对比等阻电热丝的发热效果","九全 图 18.4-3"],[62,3,"7.电与磁","研究磁体周围磁场的方向","拖磁针采样，切换条形和蹄形磁体，逐点描绘方向","九全 图 20.1-6、7"],[63,3,"7.电与磁","奥斯特实验","通断、反向电流，观察导线附近磁针偏转","九全 图 20.2-1"],[64,3,"7.电与磁","探究通电螺线管外部磁场的方向","换电流方向或绕向，对照磁针偏转和磁极","九全 图 20.2-3、4"],[65,3,"7.电与磁","制作简易电磁起重机","控制电流和匝数，定性比较吸引能力","九全 图 20.3-2"],[66,3,"7.电与磁","电磁继电器","分开控制与工作电路，慢放衔铁和触点切换","九全 图 20.3-6"],[67,3,"7.电与磁","通电导体棒在磁场中运动","分别反转电流与磁场，先预测再观察运动方向","九全 图 20.4-2"],[68,3,"7.电与磁","通电线圈在磁场中转动","逐帧观察受力，接入第163页换向器比较连续转动","九全 图 20.4-3、4"],[69,3,"7.电与磁","磁场中运动的导体产生感应电流的条件","改开闭、运动方向和磁场方向，看电流表偏转","九全 图 20.6-2"],[70,3,"7.电与磁","手摇发电机发电","调转速，观察两只反接LED和交变电流波形","九全 图 20.6-6"],[71,3,"8.电磁波及其应用","水流导光","改入射角，观察光在水与空气界面处的传播路径","九全 图 21.3-6"]]
const gradeNames=['全部','八年级上册','八年级下册','九年级全册','专题演示','高中物理']
let unit='',reopen=0
const main=document.querySelector('main'),query=document.querySelector('#query')
const chips=(arr,n,k)=>'<div class="filters">'+arr.map((a,i)=>'<button data-'+k+'="'+i+'" aria-pressed="'+(n===i)+'" class="'+(n===i?'selected':'')+'">'+a+'</button>').join('')+'</div>'
const term=s=>s.normalize('NFKC').toLowerCase().replace(/\s+/g,'')
const modelCourses=[[101,5,"牛顿运动定律","水平传送带模型","调节带速、初速度和带长，对照滑痕、相对速度与发热量","力学 传送带 相对位移 摩擦力 临界 运动图像"],[102,5,"牛顿运动定律","倾斜传送带模型","改变坡度与摩擦因数，判断货箱会折返、随带运动，还是共速后再滑动","力学 斜面 上坡 下坡 静摩擦力 反向运动"],[103,5,"直线运动","追及相遇问题","调节发车时间与加速度，用速度图的面积和位置图的交点判断相遇次数","追赶 汽车 速度图像 位移 刹车 制动 最小间距 匀变速"],[104,5,"牛顿运动定律","滑块与木板模型","比较光滑与粗糙地面，观察滑块在板边共速、滑出或与木板一起减速","板块模型 木板 物块 滑动摩擦 动量守恒 相对位移 临界条件"],[105,5,"动量与碰撞","一维碰撞与动量守恒","改变质量比和恢复系数，观察弹性碰撞、反弹和粘连，追踪质心与能量损失","动量定理 弹性碰撞 非弹性碰撞 完全非弹性碰撞 质心 冲量"],[106,5,"直线运动","自由落体与等时摄影","改变两球的质量、高度与释放时刻，用等时位置和光电门读数研究自由落体","自由落体 竖直运动 比例法 下落时间 重力 加速度"],[107,5,"直线运动","打点计时器与纸带分析","观察计时器随小车运动打点，选择计数间隔，用纸带读数计算速度和加速度","纸带 逐差法 计数点 打点周期 频率 匀变速 实验 测量误差"],[108,5,"运动的描述","公交车过桥与参考系","切换地面和车厢参考系，比较车头上桥、车头下桥和整车通过，判断车长能否忽略","质点 时间 时刻 参考系 相对运动 匀速直线 过桥"],[109,5,"运动的描述","位移、路程与平均速度","改变两段路线的方向和用时，比较折返、绕行时的路程、位移、平均速度与平均速率","位移和路程 时刻 时间间隔 标量 矢量 三角形法则 平均速度 平均速率"],[110,5,"直线运动","直线运动与三种图像","让小车按速度折线行驶，调整每段加速度，比较位置、速度、加速度图和有向面积","匀变速 速度图像 时间 加速度 斜率 位移 路程 刹车 x-t v-t a-t 推论"],[111,5,"曲线运动","小船过河与速度合成","输入河宽与水速，调整船头，比较水流小于、等于和大于船速时的最优路线","渡河 小船 矢量 合运动 分运动 速度合成 最短位移 临界"],[112,5,"曲线运动","平抛、斜抛与速度分解","用等时留影和分运动投影判断速度方向，比较平抛、斜抛和水平初速为零时的落地时间","曲线运动 平抛 斜抛 自由落体 抛物线 切线 合成分解"],[113,5,"圆周运动","圆周运动与向心加速度","比较不同半径、角速度和时间间隔，观察弧长、位移、速度变化量和向心力","线速度 角速度 周期 频率 圆周运动 向心加速度 速度矢量 弧度"],[114,5,"圆周运动","转盘上双物块的临界条件","两物块分处圆心两侧，调节角速度，判断何时需要拉力、静摩擦能否维持共同转动","圆周运动 临界 静摩擦 轻绳 转台 向心力 张力"],[115,5,"机械振动与机械波","弹簧振子的简谐运动","用旋转矢量追踪简谐运动，观察质量、劲度系数和初相位对周期、速度和能量的影响","简谐运动 周期 弹簧振子 回复力 动能 弹性势能 初相位"],[116,5,"机械振动与机械波","单摆的周期与受力","对照真实摆角方程与小角近似，观察摆线张力、重力分解和机械能变化","单摆 周期 重力加速度 简谐运动 张力 等时性"],[117,5,"机械振动与机械波","机械波的形成与传播","观察波前到达、横纵波切换与质点振动，比较传播速度、振动速度和起振时刻","机械波 横波 纵波 波速 波长 周期 波动图像 振动图像"],[118,5,"机械振动与机械波","波形快照与波速多解","固定两次波形和时间间隔，改变传播方向与整波数，观察相同快照对应的不同波速","波的图像 多解 波长 周期 平移法 振动图像 机械波"],[119,5,"机械振动与机械波","波的叠加与驻波","把两条正弦波逐点叠加，比较同向增强、反相抵消和反向传播形成的驻波","波动 干涉 叠加原理 驻波 波峰 波谷 波节 波腹"],[120,5,"机械振动与机械波","双波源水波干涉","观察双源水面起伏，移动探针比较波程差、分位移和合振幅，切换振幅分布图","机械波 干涉 水波 叠加 波程差 振幅 相位"],[121,5,"光的干涉","双缝干涉与条纹间距","移动光屏探针，比较两路光程差和相对光强，改变波长、缝距与屏距测量条纹间距","双缝干涉 杨氏实验 干涉条纹 光程差 波长 亮纹 暗纹"],[122,5,"光的干涉","薄膜干涉与劈尖条纹","扫描膜厚，比较两界面的反射相位，调节折射率观察增透膜和等厚条纹","薄膜干涉 半波损失 减反射 空气劈尖 增透膜 检查平整度"],[123,5,"万有引力与航天","椭圆轨道与开普勒三定律","沿椭圆追踪行星，比较近星点和远星点的等时扇形，改变轨道和中心天体质量检验第三定律","行星 太阳 开普勒三定律 万有引力 椭圆 焦点 面积速度 半长轴 周期 天文单位"],[124,5,"万有引力与航天","星球自转与地表重力","沿球面移动观察点，分解万有引力，比较两极与赤道的重力、向心加速度和自转线速度","万有引力 重力 纬度 黄金代换 向心加速度 天体自转 体重 赤道 两极"],[125,5,"万有引力与航天","卫星环绕与天体质量测算","比较不同高度卫星的线速度和周期，用环绕数据反推中心天体质量和密度，观察同步条件","万有引力 卫星 环绕问题 同步卫星 第一宇宙速度 天体密度 黄金代换 地球"],[126,5,"万有引力与航天","双星系统与共同质心","观察两颗星围绕质心做圆周运动，切换质心与随星参考系，对照两星的速率、受力和动量","双星 质心 万有引力 环绕半径 角速度 动量 总质量 相对运动"],[127,5,"相互作用与平衡","共点力合成与平行四边形","拖动第二个力观察合力变化，对照平行四边形与首尾相接法，加入第三个力或分解合力","力的合成 分解 矢量 平行四边形 三角形 正交分解 共点力 合力范围"],[128,5,"相互作用与平衡","斜面分解与静摩擦临界","连续调整斜面倾角，分解重力并比较维持静止所需的摩擦与最大静摩擦，判断相对运动趋势","力的正交分解 斜面 重力 弹力 摩擦力 平衡 静摩擦因数 临界角"],[129,5,"相互作用与平衡","三力平衡与动态悬挂","改变一根绳的方向，追踪两绳张力，演示正交分解、力三角形、拉密定理和最小拉力","共点力平衡 拉密定理 动态平衡 绳张力 三角形法 相似三角形 最小值"],[130,5,"牛顿运动定律","斜拉物块与动能定理","在水平面或斜面施加恒力，调节施力方向与摩擦，观察制动、静止或折返，比较合力功与动能变化","牛顿第二定律 动力学 两类基本问题 功 功率 动能定理 机械能 摩擦生热 斜面 反求力"],[131,5,"动量与碰撞","变力冲量与动量定理","拖动力图的三个端点，比较恒力、脉冲、正负抵消下的冲量、速度与动量变化","冲量 动量定理 变力 恒力 面积 牛顿第二定律 平均力 缓冲"],[132,5,"牛顿运动定律","剪绳瞬间与弹簧弹力","对照双球由轻绳和弹簧连接的两组实验，剪去顶部悬线，在同一时刻比较初加速度和后续运动","瞬时问题 弹力突变 轻绳 弹簧 剪断 牛顿第二定律 机械能 失重"],[133,5,"牛顿运动定律","受外力的滑块与木板","从静止开始分别拉动上块或下板，寻找共同运动的最大拉力，比较地面与接触面的摩擦、发热和滑出时刻","板块模型 外力 静摩擦 共同加速度 临界条件 相对位移 摩擦热"],[134,5,"动量与碰撞","弹簧碰撞与最大压缩量","跟踪光滑面上两个物块压缩和释放弹簧的全过程，比较相对动能、弹性势能和动量守恒","弹簧模型 弹性碰撞 最大压缩量 动量守恒 能量守恒 共同速度 质心系"],[135,5,"动量与碰撞","可移动圆弧与水平动量守恒","小球冲上光滑圆弧，比较固定与可动轨道，追踪支持力、最高点、水平动量和机械能","圆弧小车 弧形槽 机械能守恒 水平动量守恒 最高点 共速 曲面相对运动"],[136,5,"曲线运动","移动直杆与滑块的合运动","分别设置竖杆平移和滑块沿杆运动的初速度与加速度，观察两方向的合成轨迹和等时投影","合运动 分运动 速度合成 运动分解 曲线运动 直杆 滑块 蜡块 参考系"],[137,5,"机械振动与机械波","漂浮物的竖直简谐运动","调节柱体密度、浸入深度和横截面积，推导浮力差产生的回复力，对比动能与振动势能","浮力 漂浮 简谐运动 回复力 阿基米德原理 浮沉条件 液体密度"],[138,5,"运动的描述","两种打点计时器的工作原理","慢放观察电磁式和电火花式打点计时器的内部结构，逐点比较打点周期、纸带间距与速度","打点计时器 电火花计时器 电磁计时器 纸带 振片 线圈 墨粉纸 复写纸 交流电"],[139,5,"静电场","电子转移与电荷守恒","跟踪电子从一个物体转移到另一个物体，比较绝缘体摩擦与相同金属球接触前后的电荷量","正负电荷 摩擦起电 接触起电 元电荷 电荷守恒 电子转移 导体 两种电荷"],[140,5,"静电场","点电荷的电场与等势线","改变两个点电荷的电量与间距，移动试探电荷，比较场强矢量、电势分布和电场力做功","库仑定律 点电荷 电场线 等势面 电势差 电势能 零场强 叠加原理 电偶极子"],[141,5,"静电场","带电圆环、球壳和实心球","沿轴线移动场强探针，比较均匀带电圆环、薄球壳与实心绝缘球的电场和电势","电场叠加 带电圆环 球壳 实心球 对称性 场强 电势 高斯定理"],[142,5,"静电场","平行板电容器的动态变化","保持电压或电荷量，分别改变板间距离、正对面积与相对介电常数，对照场强、储能和静电计示意","电容器 电容 平行板 静电计 带电量 电压 场强 电介质 电能 动态分析"],[143,5,"静电场","静电平衡与空腔屏蔽","切换外加匀强电场与腔心电荷，扫描空腔、导体和外部，观察场强、电势和感应电荷的变化","静电平衡 静电屏蔽 金属空腔 感应电荷 等势体 球壳 导体"],[144,5,"带电粒子运动","直线加速器与漂移管同步","逐段跟踪带电粒子，比较交变电压、动能和管长，观察电压极性为何要在管内反转","直线加速器 交变电场 漂移管 带电粒子 加速 电势差 动能定理 交流电 同步"],[145,5,"带电粒子运动","带电粒子的加速与偏转","从静止释放带电粒子，穿过加速场和横向电场，测量出射偏角与屏上位移，判断是否撞板","示波管 示波器 带电粒子 电场 加速 偏转 比荷 类平抛 临界电压 荧光屏"],[146,5,"带电粒子运动","交变电场中的往复与漂移","调节方波电压、频率和入射速度，比较粒子每周期的速度与位移变化，定位换向、折返和碰板时刻","交变电场 带电粒子 方波 周期运动 漂移 速度图像 加速度 电压 时间"],[147,5,"磁场与磁场力","直导线磁场与平行电流","沿探针路径观察两根长直导线的磁场方向和磁感应强度，比较反向通电与等量同向通电的相互作用","奥斯特 直线电流 磁场 磁感应强度 安培定则 右手螺旋定则 平行电流 磁针"],[148,5,"磁场与磁场力","圆电流与螺线管的轴线磁场","改变电流、匝数、半径和管长，比较单环与多环的轴线磁场，检验长螺线管近似条件","通电螺线管 磁极 磁场方向 安培定则 螺线管内部 电磁铁 磁感应强度"],[149,5,"磁场与磁场力","弯曲导线的安培力与有效长度","沿导线分段求和，比较直导线、折线、圆弧和闭合圆环在匀强磁场中的安培力，改变磁场与电流的方向","安培力 左手定则 有效长度 弯曲导线 等效直线 磁感应强度 夹角"],[150,5,"磁场与磁场力","洛伦兹力与螺旋运动","改变电荷正负、初速度方向与磁感应强度，观察匀强磁场中的回旋方向、半径、周期和螺距","洛伦兹力 带电粒子 匀强磁场 圆周运动 螺旋线 磁场力 左手定则 速度分解"],[151,5,"电磁感应","磁体穿过线圈与楞次定律","让磁体沿线圈轴线匀速通过，比较不同极性、速度、匝数和断开状态下的磁通变化、感应电流与阻力","楞次定律 法拉第电磁感应定律 磁通量 检流计 感应电流 磁体 线圈"],[152,5,"电磁感应","矩形线框进出有界磁场","改变线框和磁场的宽度，逐段判断穿入、完全重叠和穿出的磁通量、电流及外力做功","磁通量 有界磁场 金属框 有效面积 感应电流 楞次定律 安培力 热量 法拉第"],[153,5,"交变电流","旋转线圈的磁通与感应电动势","连续转动矩形线圈，比较有向投影、单匝磁通与感应电动势，改变角速度、匝数、磁感应强度和初相位","交流发电机 交变电流 中性面 正弦 磁通量 法拉第电磁感应定律 峰值 有效值"],[154,5,"交变电流","交变电流的有效值与热效应","比较正弦、半波、全波、方波和矩形脉冲的有效值，观察同一电阻上交流与等效直流的累计热量","交变电流 有效值 平均值 最大值 电功率 焦耳热 半波整流 全波整流 占空比"],[155,5,"恒定电流","电荷定向移动与电流","观察载流子穿过导体横截面，改变电荷符号、漂移速率与截面积，对照电流和电池容量","电流 微观表达式 电荷量 电子 电池容量 安时 毫安时 电流方向"],[156,5,"恒定电流","导线拉伸与电阻率","拉长同一根导线，比较等体积拉伸和等截面换线，利用温度系数预测电阻、电流与发热功率","电阻 电阻率 温度 控制变量 电阻定律 横截面积 伏安特性 欧姆定律"],[157,5,"恒定电流","闭合电路与最大输出功率","拖动负载滑片，对照电源的 U-I 直线、内外功率和供电效率，定位最大输出功率点","闭合电路 欧姆定律 短路 断路 电源内阻 电动势 最大输出功率 路端电压"],[158,5,"恒定电流","混联电路的动态分析","在串联与并联部分之间追踪电流、电压和功率，比较支路断开及电源内阻对变化方向的影响","动态电路 并联 串联 路端电压 滑动变阻器 电路简化 闭合电路欧姆定律"],[159,5,"恒定电流","表头改装与量程校准","用同一只表头改装电流表和电压表，改变满偏电流与扩大倍数，观察指针偏转和附加电阻","电流表 电压表 表头改装 满偏电流 内阻 量程 分流 分压 电表校准"],[160,5,"恒定电流","滑动变阻器的分压与限流","用同一电源与负载切换分压、限流两种接法，拖动滑片观察输出电压曲线和变阻器功耗","分压 限流 滑动变阻器 滑片 电路设计 并联 负载效应"],[161,5,"恒定电流","伏安法内接外接与系统误差","切换内外接法，同步显示两只表的读数、真实电流和电压，计算测量偏差并选择合适接法","电阻测量 伏安法 电流表内接 外接 电压表 分流 分压 误差 临界电阻"],[162,5,"恒定电流","多用电表的欧姆挡与调零","切换倍率，观察欧姆表从断开、短接、调零到接入未知电阻的全过程，比较电池变化造成的读数偏差","多用电表 万用表 欧姆表 欧姆挡 指针 调零 中值电阻 倍率 红黑表笔"],[163,5,"恒定电流","电容器的充电与放电","在充电、放电和反向充电之间切换，改变电阻、电容和切换时刻，观察电压连续与电流突变","电容器 RC 充电 放电 电压 时间常数 电能 动态电路"],[164,3,"3.电流和电路","双灯实物接线与电路图","点击或拖连八个接线柱，切换实物与电路符号，对照灯泡亮灭和等势节点，排查断路、短路与开关位置","初中物理 连接实物图 串联 并联 电路图 转换 短路 断路 开关"],[165,3,"4.电压与电阻","双灯电路巡检与故障定位","移动电表测点，对照两盏灯、干路与支路的电压和电流，利用故障现象推断断路或短路的位置","初中物理 串并联 电流测量 电压表测量对象 电路故障 电压规律 断路 短路"],[166,3,"5.欧姆定律","单表两次测量求电阻","用一只表和已知电阻完成两次测量，比较串联分压、并联分流和总量减分量的四种方案","初中物理 单表法 特殊方法测电阻 电阻测量 伏伏法 安安法 总量法 差值"],[167,3,"5.欧姆定律","灯丝升温与伏安特性","调节灯泡两端电压，比较升温灯丝与定值电阻的伏安曲线，测出不同工作点的阻值和实际功率","初中物理 小灯泡 伏安法 额定电压 测电功率 非线性 焦耳热 欧姆定律 电阻"],[168,3,"6.电功率","双容器焦耳热对照实验","切换等电流、等电压和分流实验，比较两根电热丝的电流、累计发热量与容器温升","初中物理 焦耳定律 控制变量法 焦耳热 电热丝 电流 电阻 热量 转换法"],[169,3,"6.电功率","电热器换挡与电能表计量","组合两根电热丝实现多挡切换，按时段计算功率、电能和电能表转数，比较额定与实际电压","初中物理 电功率 电能表 千瓦时 多挡电热器 电功 额定电压 电能 消耗 电热水壶"],[170,3,"6.电功率","电动机启动与电功分配","从静止启动直流电动机，比较空载、带载和堵转的电流与发热，核算输入电功、转动动能和对外做功","初中物理 电功 电功率 焦耳定律 非纯电阻电路 电机 堵转 热量 效率 反电动势"],[171,3,"6.电功率","家庭电路的并联负载与过载","依次投入三条并联支路，改变负载额定功率、供电电压和模型阈值，区分支路断路、干路断路与总电流超限","初中物理 家庭电路 并联 过载 火线 零线 总功率 支路故障 断路器"],[172,3,"6.电功率","滑动变阻器的允许调节范围","拖动滑片，分别判断电流表、电压表和定值电阻功率约束，计算可用阻值区间及对应最大功率","初中物理 动态电路 极值 电表安全 量程 滑动变阻器 电功率 临界 电路计算"],[173,3,"1.内能","比热容与两杯物质的热交换","设置质量、比热容和初温，比较相同吸热量下的温升，或让两杯物质通过导热桥交换热量","初中物理 热量 比热容 水 煤油 质量 温度变化 放热 混合 热平衡 热传递"],[174,3,"1.内能","扩散与分子的无规则运动","撤去两组隔板，用相同随机样本比较不同温度下的扩散进程，跟踪单个粒子并对照整体浓度变化","初中物理 分子热运动 扩散 无规则运动 浓度 温度 布朗运动"],[175,3,"1.内能","分子间的引力、斥力与势能","拖动右侧分子，分开观察引力和斥力，在平衡间距前后比较合力方向、势能和外力做功","初中物理 分子间作用力 分子势能 分子动理论 分子间距 排斥力 引力"],[176,3,"1.内能","活塞压缩与气体内能变化","拖动活塞，对照绝热压缩、等温压缩和等压膨胀，观察压强、温度、吸热量与外界做功","初中物理 空气压缩 气体内能 做功 热传递 理想气体 绝热膨胀 气筒"],[177,3,"2.内能的利用","气体受热与塞子弹出","改变加热量和塞子质量，追踪理想气体膨胀推动塞子的过程，对照内能减少、克服外压做功与动能","初中物理 水蒸气 瓶塞 气体 热机 内能转化机械能 活塞 气缸 热量"],[178,3,"2.内能的利用","汽油机与柴油机的四个冲程","转动曲柄或选择冲程，比较两类内燃机的进气、压缩、点火与喷油，读取活塞位移、气缸容积与做功频次","初中物理 内燃机 热机 汽油机 柴油机 四冲程 吸气 排气 做功 飞轮 点火"],[179,3,"2.内能的利用","燃料热值与能量利用效率","比较同量燃料加热介质与驱动负载的能量去向，按燃料热值、燃烧比例、效率计算温升、输出功率或路程","初中物理 热值 效率 能量守恒 汽车 热机效率 燃料 不完全燃烧 加热 水"],[180,1,"3.物态变化","冰的熔化与水的沸腾曲线","从零下的冰或常温水开始加热，对照温度曲线、冰水共存和沸腾时的质量变化，定位四段吸热过程","初中物理 晶体 熔化 冰 水 沸腾 汽化 温度 时间 图线 潜热 热量"],[181,3,"2.内能的利用","小球反弹与能量转化","逐次定位落地和最高点，用落差、反弹速度和能量曲线解释机械能的变化，区分机械能减少与总能量守恒","初中物理 反弹 弹跳 势能 动能 内能 机械能守恒 能量转化 碰撞"],[182,2,"3.压强","柱体切割、叠放与接触压强","改变均匀长方体的切割方向和比例，比较移走切块与原地叠放时的压力、受力面积和平均压强","初中物理 压强 压力 柱体 切割 叠放 受力面积 密度 水平地面"],[183,2,"3.压强","异形容器与液体对底部的压力","对照直筒和变截面容器，在等液深、等体积之间切换，比较底部压强、压力和液体重力","初中物理 液体压强 容器形状 大底 小底 液体压力 侧壁 压强差"],[184,2,"3.压强","大气压与倾斜液柱的竖直高度","转动气压计玻璃管，比较竖直液面差和沿管长度，改变液体密度、外界气压与管顶压强","初中物理 大气压强 托里拆利 水银 玻璃管 倾斜 高度差 测量"],[185,2,"4.浮力","浸入过程、测力计与液面上升","缓慢下放圆柱，追踪测力计示数、液面升高和容器底压，比较刚浸没与继续下沉时的浮力","初中物理 浮力 阿基米德原理 双测力计 排水法 液面变化 浸没 压力差 密度"],[186,2,"4.浮力","浮筒加配重与最大载荷","向密闭浮筒逐渐加入内置配重，改变液体密度和筒体尺寸，判断何时恰好浸没、何时需外力支持","初中物理 漂浮 空心 浮力 配重 船 最大载重 悬浮 密度 浮沉条件"],[187,2,"4.浮力","称重法测固体和液体密度","把同一个实心柱体依次置于空气、水和待测液体中，用三次测力计示数反推体积、物体密度和液体密度","初中物理 密度测量 浮力 弹簧测力计 称重法 阿基米德原理 求密度"],[188,2,"3.压强","连通器与双臂液柱压强计","改变两侧施加的压强和管径，比较两臂液面升降量、液面总高度差和同一水平面的压强","初中物理 液体压强 连通器 U形管 压强计 同一深度 密度 压强差"],[189,2,"6.简单机械","杠杆的力臂与最小动力","拖动施力方向，画出支点到作用线的垂线，比较不同拉力角度下保持杠杆水平所需的力","初中物理 力臂作图 杠杆平衡 力矩 最小力 省力费力 动力阻力"],[190,2,"6.简单机械","绕绳方式与滑轮组的机械效率","切换一到四段承重绳，观察绳端标记与重物的联动，分开计算提升动架和克服阻力的功","初中物理 定滑轮 动滑轮 绕绳 滑轮组 机械效率 功率 绳端路程"],[191,2,"6.简单机械","斜面省力与机械效率","固定提升高度，调节倾角和动摩擦因数，沿斜面匀速提升货物并与直接竖直提升比较","斜面高度 机械效率 做功 摩擦力 功率 沿斜面拉力 省力"],[192,5,"相互作用与平衡","劈尖的力分解与侧向推力","缓慢压入光滑劈尖，观察两侧滑块分开的距离，并用作图和虚功两种方式分析侧向推力","劈 木楔 斧头 分力 力的合成与分解 平衡 法向力 功"],[193,5,"静电场","同号带电悬球的平衡角","缓慢改变两球所带电荷量，求出悬线夹角、球心距与拉力，检验库仑力和受力三角形","库仑定律 同种电荷 排斥 悬球 张力 力的平衡 等量点电荷"],[194,5,"动量与碰撞","可移动斜面与系统质心","滑块从活动斜面上由静止释放，对比固定斜面的轨迹、速度和系统质心，跟踪地面法向力","光滑可动斜面 斜劈 反冲 机械能守恒 水平方向动量守恒 质心"],[195,5,"牛顿运动定律","绳联滑块与悬挂物的机械能","在水平桌面或光滑斜面上连接悬挂物，切换定滑轮和动滑轮，比较两端速度、加速度和重力势能","连接体 牛顿第二定律 机械能守恒 速度关联 滑轮 轻绳张力 桌面"],[196,2,"1.力","弹簧测力计的读数与调零","逐渐加挂砝码，观察弹簧伸长和指针示数，校正零点误差，识别超过刻度范围的情况","弹力 初中物理 力 弹簧测力计 胡克定律 重力 质量 调零 秤 量程"],[197,5,"直线运动","等时圆与不同斜率的弦","让小球沿竖直圆内的三条光滑弦同时滑动，比较不同倾角下的路程、加速度和到达时刻","高中物理 等时圆 二级结论 切线 自由落体 匀加速直线运动 圆弦"],[198,1,"4.光现象","倾斜玻璃板与蜡烛的虚像","绕底边转动玻璃板，通过反射光线的反向延长线定位烛焰，比较虚像与直立替代蜡烛是否重合","镜面成像 作图 倾斜平面镜 玻璃板 蜡烛 虚像 光屏"],[199,1,"5.透镜及其应用","透镜的三条特殊光线与成像","移动物体穿过两倍焦距和焦点，逐条作图并比较出射光的会聚、平行与发散，处理无穷远成像","光路图 透镜成像规律 薄透镜 放大镜 倒立 实像 正立 虚像 焦距 特殊光线"],[200,1,"5.透镜及其应用","光具座调焦与光屏上的光斑","固定发光箭头与透镜，移动光屏观察两个发光点从模糊到清晰的过程，比较孔径和高度对成像的影响","凸透镜 物距 像距 光具座 光屏调焦 清晰像 放大缩小 遮挡 光斑"],[201,3,"1.内能","固体、液体和气体中的粒子运动","并排观察三种简化微观模型，锁定示踪粒子，对比振动、扩散、碰壁以及均方位移","固液气 物态变化 微观结构 物态 分子热运动 气体 无规则运动 分子动理论"],[202,3,"5.欧姆定律","电阻箱与等效替代法测电阻","先测未知电阻所在回路的电流，再接入可调电阻箱，寻找相同示数，并检验改变保护电阻引入的误差","等效替代法 测电阻 伏安法 特殊方法 电阻箱 电流表 控制变量"],[203,5,"带电粒子运动","示波管的扫描与波形稳定","在荧光屏上跟踪电子束光点，改变信号频率和水平扫描周期，逐次叠加扫描线并判断波形是否稳定","示波器 示波管 电子束 水平偏转 竖直偏转 电场 正弦波 交变电压 扫描周期"],[204,2,"5.功和机械能","起重机的拉力、做功与功率","比较重物起升和下放三个阶段的拉力、瞬时功率及重力做功，核对初末静止但过程动能变化的情况","起重机 吊车 电动机 正功 负功 功率 机械能 超重失重 动能定理"]]
const original=books.map(([title,p,g,topic,d,slug])=>({book:g==='初中'?4:5,chapter:g==='初中'?'电与磁专题':slug==='ac'?'交变电流':'电路应用',title,d,topic,slug,p,search:term([title,g+'物理',topic,d,...(topics[slug]||[]),slug==='motor'?'直流电动机':''].join('·'))}))
const entries=courses.map(([id,book,chapter,title,d,keys])=>({id,book,chapter,title,d,topic:gradeNames[book],search:term([title,'初中物理',gradeNames[book],chapter,d,keys,'3D 三维'].join('·'))})).concat(original,modelCourses.map(([id,book,chapter,title,d,keys])=>({id,book,chapter,title,d,topic:gradeNames[book],search:term([title,gradeNames[book],chapter,d,keys].join('·'))})))
// Display numbers only: never use these for a URL, asset key, purchase or grant.
const groupOrder=["1|0.开启科学探索之旅","1|1.机械运动","1|2.声现象","1|3.物态变化","1|4.光现象","1|5.透镜及其应用","1|6.质量与密度","2|1.力","2|2.运动和力","2|3.压强","2|4.浮力","2|5.功和机械能","2|6.简单机械","3|1.内能","3|2.内能的利用","3|3.电流和电路","3|4.电压与电阻","3|5.欧姆定律","3|6.电功率","3|7.电与磁","3|8.电磁波及其应用","4|电与磁专题","5|交变电流","5|电路应用","5|牛顿运动定律","5|直线运动","5|动量与碰撞","5|运动的描述","5|曲线运动","5|圆周运动","5|机械振动与机械波","5|光的干涉","5|万有引力与航天","5|相互作用与平衡","5|静电场","5|带电粒子运动","5|磁场与磁场力","5|电磁感应","5|恒定电流"]
const rank=e=>{const n=groupOrder.indexOf(e.book+'|'+e.chapter);return n<0?groupOrder.length:n}
entries.sort((a,b)=>a.book-b.book||rank(a)-rank(b)||a.chapter.localeCompare(b.chapter,'zh-CN'))
entries.forEach((x,i)=>{x.no=String(i+1).padStart(3,'0');x.search+=term('·'+gradeNames[x.book]+'·'+x.chapter+'·'+(x.book<=3?'初中物理 '+['','八上 初二上','八下 初二下','九年级 初三'][x.book]:'')+'·'+(x.id>100?'互动实验 3D 三维':''))})
const numberLabel=x=>'<span class="lessonNo">'+x.no+'</span>'
const cover=x=>x.id?(x.id>100?'models/':'junior/')+x.id+'.webp':thumbPath+x.p+'.webp'
function matches(x,w){
 if(w==="九年级"||w==="初三"||w==="九上"||w==="九下")return x.book===3||x.book===4
 if(w==="八上"||w==="初二上")return x.book===1
 if(w==="八下"||w==="初二下")return x.book===2
 if(w==="八年级"||w==="初二")return x.book===1||x.book===2
 w=w.replace(/初二(上|下)/g,'八$1').replace(/(?:初三|九年级)(?:上册?|下册?)?/g,'九年级').replace(/输送带|传输带/g,'传送带').replace(/([八九])年级([上下])册?/g,'$1$2')
 if(w==='初中')return x.book<=4
 if(w==='高中')return x.book===5
 if(w==='传输带'||w==='输送带')w='传送带'
 w=w.replaceAll('库伦','库仑')
 const serial=/^(?:#|第|编号)?(\d+)号?$/.exec(w)
 return serial?Number(serial[1])===Number(x.no):x.search.includes(w)
}
const resetQuery=document.getElementById('clearQuery')
const shelfKey='physics.catalog.junior1'
function restoreSelection(){
 try{
  const prev=JSON.parse(sessionStorage.getItem(shelfKey)||'null')
  if(!prev||prev.until<Date.now()||typeof prev.q!=='string'||!Number.isInteger(prev.grade)||!gradeNames[prev.grade])return
  query.value=prev.q;grade=prev.grade
  if(entries.some(x=>x.chapter===prev.unit&&x.book===grade))unit=prev.unit
  reopen=+prev.y||0
 }catch{}
}
function rememberSelection(){
 try{sessionStorage.setItem(shelfKey,JSON.stringify({grade,q:query.value,unit,y:scrollY,until:Date.now()+1800000}))}catch{}
}
function shelf(){
 const box=document.querySelector('#library')
 if(!box)return
 if(document.getElementById('notFound'))document.getElementById('notFound').hidden=true
 resetQuery.hidden=!query.value
 const words=query.value.trim().replace(/(八上|八下|初二上|初二下|九上|九下|[八九]年级[上下]册?|八年级|九年级|初二|初三|初中|高中)(?:物理)?/g,' $1 ').split(/[\s,，、]+/).filter(Boolean).map(term)
 const allResults=entries.filter(x=>words.every(w=>matches(x,w)))
 const list=allResults.filter(x=>(!grade||x.book===grade)&&(!unit||unit===x.chapter))
 if(!box.firstChild)box.innerHTML='<div id="notFound" role="status" hidden></div><div class="titleline"><h1>课件库</h1><a class="topicsLink" href="/library/topics/">实验专题与例题 <span aria-hidden="true">↗</span></a><div id="gradeChoices"></div></div><div class="sortbar"><div id="units"></div><div class="liststats"><span role="status" id="count"></span><button class="link" data-reset="all" id="resetAll" hidden>清除筛选</button></div></div><div id="groups"></div>'
 const choices=box.querySelector('#gradeChoices')
 if(choices.dataset.active!==String(grade)){
  const focused=choices.contains(document.activeElement)
  choices.innerHTML=chips(gradeNames,grade,'grade')
  choices.dataset.active=grade
  if(focused)choices.querySelector('.selected').focus({preventScroll:true})
 }
 const sections=[...new Set(entries.filter(x=>(!grade||x.book===grade)).map(x=>x.chapter))]
 const units=document.getElementById('units')
 if(units.dataset.grade!==String(grade)){
 units.dataset.grade=grade
 units.innerHTML=sections.length?'<select id="unit" aria-label="按目录筛选"><option value="">全部主题</option>'+sections.map(k=>'<option value="'+k+'">'+(grade?'':gradeNames[entries.find(x=>x.chapter===k).book]+' · ')+k+'</option>').join('')+'</select>':''
 }
 const select=document.getElementById('unit')
 if(select){select.value=unit;select.onchange=()=>{unit=select.value;if(unit&&!grade)grade=entries.find(x=>x.chapter===unit).book;shelf();document.getElementById('unit')?.focus({preventScroll:true})}}
 document.getElementById('count').textContent=(words.length?'找到 ':'共 ')+list.length+' 份课件'
 document.getElementById('resetAll').hidden=!grade&&!unit&&!words.length||!list.length
 const groups=[...new Set(list.map(x=>x.book+'|'+x.chapter))]
 const empty='<div class="empty"><p>没有找到匹配的课件</p><button class="link" data-reset="'+(allResults.length?'grade':'all')+'">'+(allResults.length?'查看全部 '+allResults.length+' 份结果':'清除筛选')+'</button></div>'
 document.getElementById('groups').innerHTML=groups.map(k=>{
 const items=list.filter(x=>x.book+'|'+x.chapter===k),first=items[0]
 return '<section class="topic cols'+Math.min(3,items.length)+'"><h3>'+(first.id&&!grade?'<span>'+gradeNames[first.book]+'</span>':'')+first.chapter+'</h3><div class="shelf">'+items.map(x=>{
 const image=cover(x)
 const url=x.id?'#preview/'+x.id:coursePath(x.slug)
 return '<a class="thumb" href="'+url+'" '+(x.id?'data-preview="'+x.id+'"':'')+'><span class="photo"><img loading="'+(list.indexOf(x)<3?'eager':'lazy')+'" decoding="async" src="'+image+'" alt=""><i class="badge">'+(x.id?'免费演示 + VIP':'免费 + VIP')+'</i></span><strong>'+numberLabel(x)+x.title+'</strong><small>'+(x.id?x.topic+' · '+x.chapter.replace(/^\d+\./,''):x.topic)+'</small></a>'
 }).join('')+'</div></section>'
 }).join('')||'<div class="shelf">'+empty+'</div>'
 if(reopen){const y=reopen;reopen=0;requestAnimationFrame(()=>{scrollTo(0,y);rememberSelection()})}
 rememberSelection()
}
const preview=document.createElement('dialog')
preview.className='juniorView'
preview.setAttribute('aria-labelledby','previewTitle')
document.body.append(preview)
const up=document.createElement('button')
up.className='returnTop'
up.textContent='↑ 筛选'
up.setAttribute('aria-label','返回搜索和筛选')
up.hidden=true;document.body.append(up)
function positionTools(){up.hidden=scrollY<Math.min(innerHeight*.7,520)||!document.getElementById('library')}
window.addEventListener('scroll',positionTools,{passive:true})
window.addEventListener('pageshow',positionTools)
up.onclick=()=>{scrollTo(0,0);document.querySelector('#gradeChoices button.selected')?.focus({preventScroll:true})}
document.addEventListener('keydown',e=>{
 if(e.key==='/'&&!e.ctrlKey&&!e.altKey&&!e.metaKey&&!e.isComposing&&!preview.open&&document.getElementById('library')&&!e.target.closest('input,textarea,select,[contenteditable]')){
  e.preventDefault();scrollTo(0,0);query.focus();query.select()
 }
})
main.addEventListener('error',e=>{
 const image=e.target
 if(!image.matches?.('.photo img'))return
 image.hidden=true;image.parentElement.classList.add('noCover')
},true)
function present(id){
 const x=entries.find(item=>item.id===id)
 if(!x){
  history.replaceState(null,'','#product')
  const error=document.getElementById('notFound')
  error.hidden=false
  error.textContent='这份课件已下架或链接有误，请在下方按名称或知识点查找。'
  scrollTo(0,0)
  return
 }
 document.getElementById('notFound').hidden=true
 document.title=x.title+' · 张专注物理'
 preview.innerHTML='<button class="dismiss" aria-label="关闭预览">×</button><img alt="'+x.title+'实验预览" src="'+cover(x)+'"><div class="intro"><small>'+x.topic+' · '+x.chapter+'</small><h2 id="previewTitle">'+numberLabel(x)+x.title+'</h2><p>'+x.d.replace(/^改(?!变)/,'改变')+'。</p><div class="launch"><a class="btn" href="https://zz-physics-checkout.pages.dev/junior/'+id+'">免费演示 →</a><a class="link" href="https://zz-physics-checkout.pages.dev/junior/'+id+'#vip">VIP 教学</a><a class="link" href="https://zz-physics-checkout.pages.dev/junior/'+id+'#download">↓ VIP 下载</a></div><small>调参和观察免费。会员可记录数据、进行课堂挑战、下载离线课件。<a href="#vip" class="link">查看权益</a></small><div class="share"><button class="link" type="button">复制课件链接</button><span role="status"></span></div></div>'
 preview.querySelector('button').onclick=()=>preview.close()
 preview.querySelectorAll('a').forEach(a=>a.onclick=()=>rememberSelection())
 const share=preview.querySelector('.share')
 share.querySelector('button').onclick=async()=>{
  const url=new URL('#preview/'+id,location.href);url.search=''
  const status=share.querySelector('span')
  try{await navigator.clipboard.writeText(url.href);status.textContent='已复制'}catch{status.textContent=url.href}
 }
 preview.scrollTop=0
 if(!preview.open)preview.showModal()
}
preview.onclick=e=>{const r=preview.getBoundingClientRect();if(e.target===preview&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))preview.close()}
preview.onclose=()=>{
 if(!location.hash.startsWith('#preview/')||preview.open)return
 if(history.state?.previewFromCatalog){returningFromPreview=true;history.back();return}
 history.replaceState(null,'','#product')
 activeNav('product')
}
window.addEventListener('pagehide',()=>{if(document.querySelector('#library'))rememberSelection()})


function activeNav(page){
 document.body.classList.toggle('library',page==='product')
 document.querySelectorAll('nav a').forEach(a=>{
  const active=a.hash==='#'+page||page==='pay'&&a.getAttribute('href')==='?checkout=account'
  a.classList.toggle('on',active)
  if(active)a.setAttribute('aria-current','page')
  else a.removeAttribute('aria-current')
 })
 const link=document.querySelector('nav a.on')
 document.title=(page==='product'?'教师课件库':link?.textContent.trim()||'教师课件库')+' · 张专注物理'
}
if((location.hash.startsWith('#preview/')||['','#product','#home'].includes(location.hash))&&!new URLSearchParams(location.search).has('checkout'))restoreSelection()
let returningFromPreview=false
function render(){
 returningFromPreview=preview.open||returningFromPreview
 let k=location.hash.slice(1);const target=/^preview\/(\d+)$/.exec(k);if(!target&&preview.open)preview.close()
 const params=new URLSearchParams(location.search),choice=params.get('checkout')
 const book=books.find(b=>b[5]===params.get('lesson'))
 if(!k&&(choice==='account'||choice==='return'||Object.hasOwn(packages,choice))){
  const plan=packages[choice],url='https://zz-physics-checkout.pages.dev/'+(book?'?lesson='+book[5]:'')+(choice==='account'?'#pay':'#vip/'+choice)
  if(!wechat){location.replace(url);return}
  activeNav(plan?'vip':'pay')
  const back=book?'<a class="link" href="'+book[5]+'.html">← 返回《'+book[0]+'》</a>':'<a class="link" href="#'+(plan?'vip':'product')+'">← 返回'+(plan?'会员套餐':'课件库')+'</a>'
  main.innerHTML=vipStart.split('<article')[0]+'<article id="checkout">'+back+'<h1>'+(plan?plan[0]+' · ¥'+plan[1]:'邮箱登录')+'</h1><p>点微信右上角「···」，选择「在浏览器打开」。</p><p>'+(plan?'用邮箱登录，核对套餐后再付款。已付款请先核验。':'用购买时的邮箱登录，查看或下载课件。')+'</p><hr><p>也可复制下方地址，在手机浏览器中打开。</p><textarea style="width:100%;box-sizing:border-box" id="portal" rows="3" aria-label="会员地址" readonly></textarea><button class="btn wide" id="copyPortal">复制'+(plan?plan[0]+'付款':'登录')+'地址</button><p role="status" id="copyResult"></p></article>'
  document.getElementById('portal').value=url
  portal()
  return
 }
 if(choice)history.replaceState(null,'',location.pathname+location.hash)
 const requested=books.find(b=>k==='product/'+b[5])
 if(requested){location.replace(requested[5]+'.html');return}
 if(!pages.includes(k))k='product'
 if(k==='home')k='product'
 activeNav(k)
 if(k!=='product')returningFromPreview=false
 if(k==='product'&&document.getElementById('library')){
  if(target)present(+target[1])
  else if(!returningFromPreview)scrollTo(0,0)
  returningFromPreview=false
  positionTools()
  return
 }
 up.hidden=true
 scrollTo(0,0)
 if(k==='product'){main.innerHTML='<div id="library"></div>';shelf();if(target)present(+target[1])}
 else{main.innerHTML=parts[k]}
}
main.addEventListener('click',e=>{
 const card=e.target.closest('[data-preview]');if(card&&!e.metaKey&&!e.ctrlKey&&!e.shiftKey){e.preventDefault();rememberSelection();history.pushState({previewFromCatalog:true},'','#preview/'+card.dataset.preview);present(+card.dataset.preview);return}
 const b=e.target.closest('[data-grade]')
 if(b){unit="";grade=Number(b.dataset.grade);shelf();return}
 const reset=e.target.closest('[data-reset]')
 if(reset){
  if(reset.dataset.reset==='all')query.value=''
  grade=0;unit="";shelf()
  main.querySelector('.thumb')?.focus({preventScroll:true})
  return
 }
 if(e.target.closest('.thumb'))rememberSelection()
})
resetQuery.onclick=()=>{query.value='';shelf();query.focus()}
query.oninput=e=>{resetQuery.hidden=!query.value;if(!e.isComposing)shelf()}
query.oncompositionend=()=>shelf()
query.form.onsubmit=e=>{
 e.preventDefault()
 query.blur()
 if(!document.querySelector('#library')){grade=0;unit='';location.hash='product'}
 else{shelf();scrollTo(0,0)}
}
function portal(){
 const field=document.getElementById('portal'),result=document.getElementById('copyResult')

 field.onclick=()=>field.select()
 document.getElementById('copyPortal').onclick=async()=>{
  let ok=false
  try{await navigator.clipboard.writeText(field.value);ok=true}catch{field.focus();field.select();field.setSelectionRange(0,field.value.length);try{ok=document.execCommand('copy')}catch{}}
  result.textContent=ok?'已复制，请在浏览器地址栏粘贴打开。':'请长按上方地址，选择复制。'
 }
}
// Skip the extra login prompt on the main navigation. Old #pay links remain valid.
document.querySelectorAll('nav a[href="#pay"],.top .account').forEach(a=>a.href='?checkout=account')
onhashchange=render;render()
