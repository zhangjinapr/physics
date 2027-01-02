(()=>{
if(document.querySelector('zz-guide'))return
const rows=[{"grade":"八上","title":"第 1 讲 · 长度与时间测量","url":"https://www.bilibili.com/video/BV1TfpFzpEyV?p=1","chapter":"长度与时间测量","cover":"/covers/BV1TfpFzpEyV.webp","exclusive":false},{"grade":"八上","title":"答疑 · 单位换算","url":"https://www.bilibili.com/video/BV1uJaU6iEfp","chapter":"长度与时间测量","cover":"/covers/BV1uJaU6iEfp.webp","exclusive":false},{"grade":"八上","title":"2026 新版试听 · 长度和时间的测量（上）","url":"https://www.bilibili.com/video/BV11m7o6EEkM","chapter":"长度与时间测量","cover":"/covers/BV11m7o6EEkM.webp","exclusive":false},{"grade":"八上","title":"第 2 讲 · 机械运动","url":"https://www.bilibili.com/video/BV1TfpFzpEyV?p=2","chapter":"机械运动","cover":"/covers/BV1TfpFzpEyV.webp","exclusive":false},{"grade":"八上","title":"第 3 讲 · 声现象","url":"https://www.bilibili.com/video/BV1TfpFzpEyV?p=3","chapter":"声现象","cover":"/covers/BV1TfpFzpEyV.webp","exclusive":false},{"grade":"八上","title":"第 4 讲 · 光的直线传播与反射","url":"https://www.bilibili.com/video/BV1TfpFzpEyV?p=4","chapter":"光现象","cover":"/covers/BV1TfpFzpEyV.webp","exclusive":false},{"grade":"八上","title":"第 5 讲 · 平面镜成像","url":"https://www.bilibili.com/video/BV1TfpFzpEyV?p=5","chapter":"光现象","cover":"/covers/BV1TfpFzpEyV.webp","exclusive":false},{"grade":"八上","title":"第 6 讲 · 光的折射和透镜基础","url":"https://www.bilibili.com/video/BV1TfpFzpEyV?p=6","chapter":"光现象","cover":"/covers/BV1TfpFzpEyV.webp","exclusive":false},{"grade":"八上","title":"第 7 讲 · 凸透镜成像规律","url":"https://www.bilibili.com/video/BV1TfpFzpEyV?p=7","chapter":"光现象","cover":"/covers/BV1TfpFzpEyV.webp","exclusive":false},{"grade":"八上","title":"答疑 · 如何找平面镜及其夹角","url":"https://www.bilibili.com/video/BV1rBnH6EEhS","chapter":"光现象","cover":"/covers/BV1rBnH6EEhS.webp","exclusive":false},{"grade":"八上","title":"【答疑】：八上物理《光学》这么学，不烧心！","url":"https://www.bilibili.com/video/BV1XPs96iEUL","chapter":"光现象","cover":"/covers/BV1XPs96iEUL.webp","exclusive":false},{"grade":"八上","title":"第 8 讲 · 物态变化（1）","url":"https://www.bilibili.com/video/BV1TfpFzpEyV?p=8","chapter":"物态变化","cover":"/covers/BV1TfpFzpEyV.webp","exclusive":false},{"grade":"八上","title":"第 9 讲 · 物态变化（2）","url":"https://www.bilibili.com/video/BV1TfpFzpEyV?p=9","chapter":"物态变化","cover":"/covers/BV1TfpFzpEyV.webp","exclusive":false},{"grade":"八上","title":"第 10 讲 · 质量与密度","url":"https://www.bilibili.com/video/BV1TfpFzpEyV?p=10","chapter":"质量与密度","cover":"/covers/BV1TfpFzpEyV.webp","exclusive":false},{"grade":"八下","title":"第 1 讲 · 力的概念","url":"https://www.bilibili.com/video/BV1eyyfBYEwY?p=1","chapter":"力","cover":"/covers/BV1eyyfBYEwY.webp","exclusive":false},{"grade":"八下","title":"第 2 讲 · 力的作用效果","url":"https://www.bilibili.com/video/BV1eyyfBYEwY?p=2","chapter":"力","cover":"/covers/BV1eyyfBYEwY.webp","exclusive":false},{"grade":"八下","title":"第 3 讲 · 力的三要素","url":"https://www.bilibili.com/video/BV1eyyfBYEwY?p=3","chapter":"力","cover":"/covers/BV1eyyfBYEwY.webp","exclusive":false},{"grade":"八下","title":"第 4 讲 · 弹力和弹簧测力计","url":"https://www.bilibili.com/video/BV1eyyfBYEwY?p=4","chapter":"力","cover":"/covers/BV1eyyfBYEwY.webp","exclusive":false},{"grade":"八下","title":"第 5 讲 · 重力的概念与大小","url":"https://www.bilibili.com/video/BV1eyyfBYEwY?p=5","chapter":"力","cover":"/covers/BV1eyyfBYEwY.webp","exclusive":false},{"grade":"八下","title":"第 6 讲 · 重力的方向和作用点","url":"https://www.bilibili.com/video/BV1eyyfBYEwY?p=6","chapter":"力","cover":"/covers/BV1eyyfBYEwY.webp","exclusive":false},{"grade":"八下","title":"第 7 讲 · 阻力对物体运动的影响（牛顿第一定律）","url":"https://www.bilibili.com/video/BV1eyyfBYEwY?p=7","chapter":"运动和力","cover":"/covers/BV1eyyfBYEwY.webp","exclusive":false},{"grade":"八下","title":"第 8 讲 · 惯性","url":"https://www.bilibili.com/video/BV1eyyfBYEwY?p=8","chapter":"运动和力","cover":"/covers/BV1eyyfBYEwY.webp","exclusive":false},{"grade":"八下","title":"第 9 讲 · 同一直线上的二力合成","url":"https://www.bilibili.com/video/BV1eyyfBYEwY?p=9","chapter":"运动和力","cover":"/covers/BV1eyyfBYEwY.webp","exclusive":false},{"grade":"八下","title":"第 10 讲 · 平衡状态和平衡力","url":"https://www.bilibili.com/video/BV1eyyfBYEwY?p=10","chapter":"运动和力","cover":"/covers/BV1eyyfBYEwY.webp","exclusive":false},{"grade":"八下","title":"第 11 讲 · 探究二力平衡条件","url":"https://www.bilibili.com/video/BV1eyyfBYEwY?p=11","chapter":"运动和力","cover":"/covers/BV1eyyfBYEwY.webp","exclusive":false},{"grade":"八下","title":"第 12 讲 · 平衡力与相互作用力","url":"https://www.bilibili.com/video/BV1eyyfBYEwY?p=12","chapter":"运动和力","cover":"/covers/BV1eyyfBYEwY.webp","exclusive":false},{"grade":"八下","title":"第 13 讲 · 滑动摩擦力","url":"https://www.bilibili.com/video/BV1eyyfBYEwY?p=13","chapter":"运动和力","cover":"/covers/BV1eyyfBYEwY.webp","exclusive":false},{"grade":"八下","title":"第 14 讲 · 摩擦力的利与弊","url":"https://www.bilibili.com/video/BV1eyyfBYEwY?p=14","chapter":"运动和力","cover":"/covers/BV1eyyfBYEwY.webp","exclusive":false},{"grade":"八下","title":"第 15 讲 · 静摩擦力","url":"https://www.bilibili.com/video/BV1eyyfBYEwY?p=15","chapter":"运动和力","cover":"/covers/BV1eyyfBYEwY.webp","exclusive":false},{"grade":"八下","title":"第 16 讲 · 滚动摩擦力","url":"https://www.bilibili.com/video/BV1eyyfBYEwY?p=16","chapter":"运动和力","cover":"/covers/BV1eyyfBYEwY.webp","exclusive":false},{"grade":"八下","title":"第 17 讲 · 压力","url":"https://www.bilibili.com/video/BV1eyyfBYEwY?p=17","chapter":"压强","cover":"/covers/BV1eyyfBYEwY.webp","exclusive":false},{"grade":"八下","title":"第 18 讲 · 压强","url":"https://www.bilibili.com/video/BV1eyyfBYEwY?p=18","chapter":"压强","cover":"/covers/BV1eyyfBYEwY.webp","exclusive":false},{"grade":"八下","title":"第 19 讲 · 控制压强的大小","url":"https://www.bilibili.com/video/BV1eyyfBYEwY?p=19","chapter":"压强","cover":"/covers/BV1eyyfBYEwY.webp","exclusive":false},{"grade":"八下","title":"第 20 讲 · 规则柱体的压强","url":"https://www.bilibili.com/video/BV1eyyfBYEwY?p=20","chapter":"压强","cover":"/covers/BV1eyyfBYEwY.webp","exclusive":false},{"grade":"八下","title":"第 21 讲 · 压强计算专项","url":"https://www.bilibili.com/video/BV1eyyfBYEwY?p=21","chapter":"压强","cover":"/covers/BV1eyyfBYEwY.webp","exclusive":false},{"grade":"八下","title":"第 22 讲 · 液体压强","url":"https://www.bilibili.com/video/BV1eyyfBYEwY?p=22","chapter":"压强","cover":"/covers/BV1eyyfBYEwY.webp","exclusive":false},{"grade":"八下","title":"第 23 讲 · 液体压强的大小","url":"https://www.bilibili.com/video/BV1eyyfBYEwY?p=23","chapter":"压强","cover":"/covers/BV1eyyfBYEwY.webp","exclusive":false},{"grade":"八下","title":"第 24 讲 · 连通器","url":"https://www.bilibili.com/video/BV1eyyfBYEwY?p=24","chapter":"压强","cover":"/covers/BV1eyyfBYEwY.webp","exclusive":false},{"grade":"八下","title":"第 25 讲 · 大气压强","url":"https://www.bilibili.com/video/BV1eyyfBYEwY?p=25","chapter":"压强","cover":"/covers/BV1eyyfBYEwY.webp","exclusive":false},{"grade":"八下","title":"第 26 讲 · 测量大气压","url":"https://www.bilibili.com/video/BV1eyyfBYEwY?p=26","chapter":"压强","cover":"/covers/BV1eyyfBYEwY.webp","exclusive":false},{"grade":"八下","title":"第 27 讲 · 流体压强","url":"https://www.bilibili.com/video/BV1eyyfBYEwY?p=27","chapter":"压强","cover":"/covers/BV1eyyfBYEwY.webp","exclusive":false},{"grade":"八下","title":"第 28 讲 · 浮力的认识与测量","url":"https://www.bilibili.com/video/BV1eyyfBYEwY?p=28","chapter":"浮力","cover":"/covers/BV1eyyfBYEwY.webp","exclusive":false},{"grade":"八下","title":"第 29 讲 · 影响浮力大小的因素","url":"https://www.bilibili.com/video/BV1eyyfBYEwY?p=29","chapter":"浮力","cover":"/covers/BV1eyyfBYEwY.webp","exclusive":false},{"grade":"八下","title":"第 30 讲 · 阿基米德原理","url":"https://www.bilibili.com/video/BV1eyyfBYEwY?p=30","chapter":"浮力","cover":"/covers/BV1eyyfBYEwY.webp","exclusive":false},{"grade":"八下","title":"第 31 讲 · 浮力专项练习","url":"https://www.bilibili.com/video/BV1eyyfBYEwY?p=31","chapter":"浮力","cover":"/covers/BV1eyyfBYEwY.webp","exclusive":false},{"grade":"八下","title":"第 32 讲 · 物体的沉浮条件","url":"https://www.bilibili.com/video/BV1eyyfBYEwY?p=32","chapter":"浮力","cover":"/covers/BV1eyyfBYEwY.webp","exclusive":false},{"grade":"八下","title":"第 33 讲 · 浮力的应用：控制沉与浮","url":"https://www.bilibili.com/video/BV1eyyfBYEwY?p=33","chapter":"浮力","cover":"/covers/BV1eyyfBYEwY.webp","exclusive":false},{"grade":"八下","title":"答疑 · 浮力与函数图像","url":"https://www.bilibili.com/video/BV1Gk3c6XESd","chapter":"浮力","cover":"/covers/BV1Gk3c6XESd.webp","exclusive":false},{"grade":"八下","title":"第 34 讲 · 杠杆","url":"https://www.bilibili.com/video/BV1eyyfBYEwY?p=34","chapter":"机械与功","cover":"/covers/BV1eyyfBYEwY.webp","exclusive":false},{"grade":"八下","title":"第 35 讲 · 杠杆的平衡条件与分类","url":"https://www.bilibili.com/video/BV1eyyfBYEwY?p=35","chapter":"机械与功","cover":"/covers/BV1eyyfBYEwY.webp","exclusive":false},{"grade":"八下","title":"第 36 讲 · 定滑轮与动滑轮（1）","url":"https://www.bilibili.com/video/BV1eyyfBYEwY?p=36","chapter":"机械与功","cover":"/covers/BV1eyyfBYEwY.webp","exclusive":false},{"grade":"八下","title":"第 37 讲 · 定滑轮与动滑轮（2）","url":"https://www.bilibili.com/video/BV1eyyfBYEwY?p=37","chapter":"机械与功","cover":"/covers/BV1eyyfBYEwY.webp","exclusive":false},{"grade":"八下","title":"第 38 讲 · 滑轮组","url":"https://www.bilibili.com/video/BV1eyyfBYEwY?p=38","chapter":"机械与功","cover":"/covers/BV1eyyfBYEwY.webp","exclusive":false},{"grade":"八下","title":"第 39 讲 · 功","url":"https://www.bilibili.com/video/BV1eyyfBYEwY?p=39","chapter":"机械与功","cover":"/covers/BV1eyyfBYEwY.webp","exclusive":false},{"grade":"八下","title":"第 40 讲 · 功率","url":"https://www.bilibili.com/video/BV1eyyfBYEwY?p=40","chapter":"机械与功","cover":"/covers/BV1eyyfBYEwY.webp","exclusive":false},{"grade":"八下","title":"第 41 讲 · 有用功和额外功","url":"https://www.bilibili.com/video/BV1eyyfBYEwY?p=41","chapter":"机械与功","cover":"/covers/BV1eyyfBYEwY.webp","exclusive":false},{"grade":"八下","title":"第 42 讲 · 机械效率","url":"https://www.bilibili.com/video/BV1eyyfBYEwY?p=42","chapter":"机械与功","cover":"/covers/BV1eyyfBYEwY.webp","exclusive":false},{"grade":"八下","title":"第 43 讲 · 轮轴和斜面","url":"https://www.bilibili.com/video/BV1eyyfBYEwY?p=43","chapter":"机械与功","cover":"/covers/BV1eyyfBYEwY.webp","exclusive":false},{"grade":"八下","title":"第 44 讲 · 斜面的机械效率","url":"https://www.bilibili.com/video/BV1eyyfBYEwY?p=44","chapter":"机械与功","cover":"/covers/BV1eyyfBYEwY.webp","exclusive":false},{"grade":"八下","title":"第 45 讲 · 杠杆的机械效率","url":"https://www.bilibili.com/video/BV1eyyfBYEwY?p=45","chapter":"机械与功","cover":"/covers/BV1eyyfBYEwY.webp","exclusive":false},{"grade":"八下","title":"第 46 讲 · 动能","url":"https://www.bilibili.com/video/BV1eyyfBYEwY?p=46","chapter":"机械能","cover":"/covers/BV1eyyfBYEwY.webp","exclusive":false},{"grade":"八下","title":"第 47 讲 · 势能","url":"https://www.bilibili.com/video/BV1eyyfBYEwY?p=47","chapter":"机械能","cover":"/covers/BV1eyyfBYEwY.webp","exclusive":false},{"grade":"八下","title":"第 48 讲 · 机械能及其转化","url":"https://www.bilibili.com/video/BV1eyyfBYEwY?p=48","chapter":"机械能","cover":"/covers/BV1eyyfBYEwY.webp","exclusive":false},{"grade":"八下","title":"第 49 讲 · 水能和风能","url":"https://www.bilibili.com/video/BV1eyyfBYEwY?p=49","chapter":"机械能","cover":"/covers/BV1eyyfBYEwY.webp","exclusive":false},{"grade":"八下","title":"期末总结","url":"https://www.bilibili.com/video/BV1eyyfBYEwY?p=50","chapter":"期末总结","cover":"/covers/BV1eyyfBYEwY.webp","exclusive":false},{"grade":"九上","title":"第 1 讲 · 分子动理论","url":"https://www.bilibili.com/video/BV1T8opBnEWj","chapter":"分子动理论与内能","cover":"/covers/BV1T8opBnEWj.webp","exclusive":false},{"grade":"九上","title":"第 2 讲 · 内能","url":"https://www.bilibili.com/video/BV16XduBPE5R","chapter":"分子动理论与内能","cover":"/covers/BV16XduBPE5R.webp","exclusive":true},{"grade":"九上","title":"第 3 讲 · 燃料的热值","url":"https://www.bilibili.com/video/BV16XduBPELN","chapter":"分子动理论与内能","cover":"/covers/BV16XduBPELN.webp","exclusive":true},{"grade":"九上","title":"第 4 讲 · 比热容","url":"https://www.bilibili.com/video/BV1hgdgBQEmt","chapter":"分子动理论与内能","cover":"/covers/BV1hgdgBQEmt.webp","exclusive":false},{"grade":"九上","title":"答疑 · 比热容函数图像","url":"https://www.bilibili.com/video/BV17rhb6dEzb","chapter":"分子动理论与内能","cover":"/covers/BV17rhb6dEzb.webp","exclusive":false},{"grade":"九上","title":"第 5 讲 · 热机（1）","url":"https://www.bilibili.com/video/BV1jFdgBbErc","chapter":"改变世界的热机","cover":"/covers/BV1jFdgBbErc.webp","exclusive":true},{"grade":"九上","title":"第 6 讲 · 热机（2）","url":"https://www.bilibili.com/video/BV1vPdgBdEEE","chapter":"改变世界的热机","cover":"/covers/BV1vPdgBdEEE.webp","exclusive":true},{"grade":"九上","title":"第 7 讲 · 热机效率","url":"https://www.bilibili.com/video/BV1vPdgBdETa","chapter":"改变世界的热机","cover":"/covers/BV1vPdgBdETa.webp","exclusive":false},{"grade":"九上","title":"第 8 讲 · 电现象与电荷","url":"https://www.bilibili.com/video/BV1ug5g67Eyk","chapter":"认识电路","cover":"/covers/BV1ug5g67Eyk.webp","exclusive":true},{"grade":"九上","title":"第 9 讲 · 导体与绝缘体","url":"https://www.bilibili.com/video/BV1g2596rEnW","chapter":"认识电路","cover":"/covers/BV1g2596rEnW.webp","exclusive":true},{"grade":"九上","title":"第 10 讲 · 电路的组成与电路图","url":"https://www.bilibili.com/video/BV1jWLg6aER5","chapter":"认识电路","cover":"/covers/BV1jWLg6aER5.webp","exclusive":false},{"grade":"九上","title":"第 11 讲 · 电路的状态","url":"https://www.bilibili.com/video/BV1vXLw6zEJH","chapter":"认识电路","cover":"/covers/BV1vXLw6zEJH.webp","exclusive":true},{"grade":"九上","title":"第 12 讲 · 串联和并联","url":"https://www.bilibili.com/video/BV1CLL26kEeE","chapter":"认识电路","cover":"/covers/BV1CLL26kEeE.webp","exclusive":true},{"grade":"九上","title":"九上物理答疑：电学--实物图与电路图","url":"https://www.bilibili.com/video/BV1Z6aG6LEcD","chapter":"认识电路","cover":"/covers/BV1Z6aG6LEcD.webp","exclusive":false},{"grade":"九上","title":"第 13 讲 · 电流与电流表","url":"https://www.bilibili.com/video/BV1QAVs6sER1","chapter":"探究电流","cover":"/covers/BV1QAVs6sER1.webp","exclusive":false},{"grade":"九上","title":"第 14 讲 · 串联和并联的电流规律","url":"https://www.bilibili.com/video/BV11UVu6BEiH","chapter":"探究电流","cover":"/covers/BV11UVu6BEiH.webp","exclusive":true},{"grade":"九上","title":"第 15 讲 · 电压与电压表","url":"https://www.bilibili.com/video/BV1WJ766YE8E","chapter":"探究电流","cover":"/covers/BV1WJ766YE8E.webp","exclusive":true},{"grade":"九上","title":"第 16 讲 · 串并联电压的规律","url":"https://www.bilibili.com/video/BV1kfKC6VEbS","chapter":"探究电流","cover":"/covers/BV1kfKC6VEbS.webp","exclusive":true},{"grade":"九上","title":"第 17 讲 · 电路故障（上）","url":"https://www.bilibili.com/video/BV1i63x6cESH","chapter":"探究电流","cover":"/covers/BV1i63x6cESH.webp","exclusive":false},{"grade":"九上","title":"第 18 讲 · 电路故障（下）","url":"https://www.bilibili.com/video/BV1KB3f6rEZi","chapter":"探究电流","cover":"/covers/BV1KB3f6rEZi.webp","exclusive":true},{"grade":"九上","title":"第 19 讲 · 电阻及其影响因素（上）","url":"https://www.bilibili.com/video/BV1wMuZ6xE3U","chapter":"探究电流","cover":"/covers/BV1wMuZ6xE3U.webp","exclusive":true},{"grade":"九上","title":"第 20 讲 · 电阻及其影响因素（下）","url":"https://www.bilibili.com/video/BV1uthG6hEYC","chapter":"探究电流","cover":"/covers/BV1uthG6hEYC.webp","exclusive":false},{"grade":"九上","title":"第 21 讲 · 电阻器","url":"https://www.bilibili.com/video/BV1CNY76BEeD","chapter":"探究电流","cover":"/covers/BV1CNY76BEeD.webp","exclusive":true},{"grade":"九上","title":"第 22 讲 · 电流与电压、电阻的关系","url":"https://www.bilibili.com/video/BV151YD6nEN7","chapter":"欧姆定律","cover":"/covers/BV151YD6nEN7.webp","exclusive":true},{"grade":"九上","title":"第 23 讲 · 欧姆定律（上）在串联电路中的应用","url":"https://www.bilibili.com/video/BV1FDey62Ert","chapter":"欧姆定律","cover":"/covers/BV1FDey62Ert.webp","exclusive":false},{"grade":"九上","title":"第 24 讲 · 欧姆定律（下）","url":"https://www.bilibili.com/video/BV1HYhb6wEky","chapter":"欧姆定律","cover":"/covers/BV1HYhb6wEky.webp","exclusive":true},{"grade":"九上","title":"第 25 讲 · 测量电阻（上）伏安法","url":"https://www.bilibili.com/video/BV1KEag6XEAk","chapter":"欧姆定律","cover":"/covers/BV1KEag6XEAk.webp","exclusive":true},{"grade":"九上","title":"第 26 讲 · 测量电阻（下）特殊的测量方法","url":"https://www.bilibili.com/video/BV1DLaZ6FEDc","chapter":"欧姆定律","cover":"/covers/BV1DLaZ6FEDc.webp","exclusive":false},{"grade":"九上","title":"第 27 讲 · 等效电路与动态电路","url":"https://www.bilibili.com/video/BV15QaU6yEnH","chapter":"欧姆定律","cover":"/covers/BV15QaU6yEnH.webp","exclusive":true},{"grade":"九上","title":"【答疑】九上：欧姆定律 I-U图像","url":"https://www.bilibili.com/video/BV1pGnR6LERW","chapter":"欧姆定律","cover":"/covers/BV1pGnR6LERW.webp","exclusive":false},{"grade":"九上","title":"第 28 讲 · 电能与电功","url":"https://www.bilibili.com/video/BV1onHm6SE76","chapter":"电功率","cover":"/covers/BV1onHm6SE76.webp","exclusive":true},{"grade":"九上","title":"第 29 讲 · 电功率（上）","url":"https://www.bilibili.com/video/BV1xepL6yE4g","chapter":"电功率","cover":"/covers/BV1xepL6yE4g.webp","exclusive":false},{"grade":"九上","title":"第 30 讲 · 电功率（下）","url":"https://www.bilibili.com/video/BV128JS6eET3","chapter":"电功率","cover":"/covers/BV128JS6eET3.webp","exclusive":true},{"grade":"九上","title":"第 31 讲 · 电流的热效应与焦耳定律","url":"https://www.bilibili.com/video/BV1mgns6NE5A","chapter":"电功率","cover":"/covers/BV1mgns6NE5A.webp","exclusive":true},{"grade":"九上","title":"第 32 讲 · 磁现象","url":"https://www.bilibili.com/video/BV11CHw6TEGM","chapter":"磁与电","cover":"/covers/BV11CHw6TEGM.webp","exclusive":false},{"grade":"九上","title":"第 33 讲 · 电流的磁场","url":"https://www.bilibili.com/video/BV1A5sf6NEN3","chapter":"磁与电","cover":"/covers/BV1A5sf6NEN3.webp","exclusive":true},{"grade":"九上","title":"第 34 讲 · 补充：通电直导线的磁场","url":"https://www.bilibili.com/video/BV1B3xP6rEyR","chapter":"磁与电","cover":"/covers/BV1B3xP6rEyR.webp","exclusive":true},{"grade":"九上","title":"第 35 讲 · 电磁铁、电磁继电器","url":"https://www.bilibili.com/video/BV1BqxD6gE1n","chapter":"磁与电","cover":"/covers/BV1BqxD6gE1n.webp","exclusive":false},{"grade":"九上","title":"第 36 讲 · 电磁感应现象与发电机原理","url":"https://www.bilibili.com/video/BV1CtxD6jExo","chapter":"电磁相互作用及应用","cover":"/covers/BV1CtxD6jExo.webp","exclusive":false},{"grade":"九上","title":"第 37 讲 · 磁场对电流的作用与电动机原理","url":"https://www.bilibili.com/video/BV1yxxD6mEua","chapter":"电磁相互作用及应用","cover":"/covers/BV1yxxD6mEua.webp","exclusive":true},{"grade":"九上","title":"第 38 讲 · 电话和传感器","url":"https://www.bilibili.com/video/BV1khxD65EPB","chapter":"电磁相互作用及应用","cover":"/covers/BV1khxD65EPB.webp","exclusive":true},{"grade":"九上","title":"期末总结","url":"https://www.bilibili.com/video/BV1khxD65ENi","chapter":"电磁相互作用及应用","cover":"/covers/BV1khxD65ENi.webp","exclusive":false},{"grade":"九下","title":"第 1 讲 · 家用电器","url":"https://www.bilibili.com/video/BV1e32Ez6Ewp","chapter":"家庭用电","cover":"/covers/BV1e32Ez6Ewp.webp","exclusive":false},{"grade":"九下","title":"第 2 讲 · 家庭电路","url":"https://www.bilibili.com/video/BV1gK2WzJEJf","chapter":"家庭用电","cover":"/covers/BV1gK2WzJEJf.webp","exclusive":true},{"grade":"九下","title":"第 3 讲 · 安全用电","url":"https://www.bilibili.com/video/BV1sC24zDESe","chapter":"家庭用电","cover":"/covers/BV1sC24zDESe.webp","exclusive":true},{"grade":"高中","title":"绝招课1：机械能守恒","url":"https://www.bilibili.com/video/BV1e4bQzoE4v?p=1","chapter":"机械能守恒","cover":"/covers/BV1e4bQzoE4v.webp","exclusive":false},{"grade":"高中","title":"绝招课1：机械能守恒（2）","url":"https://www.bilibili.com/video/BV1e4bQzoE4v?p=2","chapter":"机械能守恒","cover":"/covers/BV1e4bQzoE4v.webp","exclusive":false}]
const host=document.createElement('zz-guide')
const bar=document.querySelector('header'),wide=matchMedia('(min-width:1024px)')
function mount(){
 const contacts=bar?.querySelectorAll('[data-contact]')
 if(contacts?.length===2)contacts[wide.matches?1:0].before(host)
 else if(bar){host.className='compact';bar.append(host)}
 else document.body.prepend(host)
}
mount()
wide.addEventListener('change',mount)
if(bar?.id==='header'){
 const layout=document.createElement('style')
 layout.textContent=`
 #header zz-guide{margin-right:10px} #header a[target="_blank"]{white-space:nowrap}
 @media(min-width:1024px) and (max-width:1160px){#header a[target="_blank"]{padding-inline:10px}#header button[data-contact]{padding-inline:12px} #header .brand{font-size:18px} #header>div.lg\\:grid{padding-inline:14px}}
 @media(max-width:360px){#header zz-guide{margin-right:6px}}
 @media(min-width:1024px){#header>div.lg\\:grid{grid-template-columns:auto 1fr auto}#header nav{margin-inline:6px}#header nav li a{padding-inline:clamp(7px,calc(4vw - 34px),16px)}}
 @media(max-width:410px){#header .brand{font-size:16px;gap:4px}#header .brand img{width:32px;height:32px}#header button[data-contact]{padding-inline:9px;font-size:14px}#header [data-aw-toggle-menu]{width:34px}}
 @media(max-width:359px){#header .brand{font-size:14px}#header .brand img{width:26px;height:26px}#header button[data-contact]{padding-inline:6px;font-size:13px}#header [data-aw-toggle-menu]{width:30px}}
 `
 document.head.append(layout)
}
const root=host.attachShadow({mode:'open'})
root.innerHTML=`<style>
:host{font:15px/1.55 system-ui;color:#103e3a;color-scheme:light}*{box-sizing:border-box}
button,input{font:inherit;color:inherit;border:1px solid #ccdeda;border-radius:14px;background:white;padding:9px 13px;cursor:pointer}
button:hover,a:hover{background:#fcead6}button:focus-visible,a:focus-visible,input:focus-visible{outline:3px solid #dd7630}
.launch,form button{background:#075653;color:white;font-weight:700;border:0}
:host{display:inline-flex;align-items:center;margin-right:9px;flex:none}
.launch{display:flex;align-items:center;justify-content:center;gap:6px;white-space:nowrap;border-radius:30px;background:linear-gradient(120deg,#005052,#007267);box-shadow:inset 0 1px 0 #ffffff4d,0 3px 0 #003f40,0 4px 10px #00474125;padding:0 16px;height:42px;transition:transform .18s}
.launch:hover{transform:translateY(-2px)}
.launch svg{width:20px;fill:#ffe095}
@media(prefers-reduced-motion:no-preference){.launch svg{animation:shine 4s ease-in-out infinite}@keyframes shine{0%,80%,100%{transform:scale(1)}90%{transform:scale(1.15) rotate(12deg)}}}
:host(.compact){margin:0}:host(.compact) .launch{font-size:14px;height:36px;padding:0 11px}
@media(max-width:600px),(min-width:1024px) and (max-width:1140px){.launch{height:37px;font-size:14px;padding:0 11px;gap:4px}.launch svg{width:16px}.extra{display:none}}
@media(max-width:420px){:host{margin-right:6px}.launch,:host(.compact) .launch{padding:0 9px;font-size:13px;height:35px}}
@media(max-width:359px){.launch svg{display:none}.launch,:host(.compact) .launch{padding:0 7px;font-size:13px}}

.launch:hover,form button:hover{background:#0d6b64}
svg{width:23px;color:#ffdc89}
dialog{background:#fffdf6;color:#103e3a;padding:0;border:none;border-radius:22px;width:min(445px,94vw);max-height:90dvh;box-shadow:0 18px 60px #0a242e42}
dialog::backdrop{background:#0a222e66}

dialog[open]{display:flex;flex-direction:column;overflow:hidden;max-height:94dvh}
header{background:linear-gradient(100deg,#fff3db 12%,#fff3db94 53%,transparent),url(/campus/scene-0-mobile.webp) center 66%/cover;padding:20px;color:#064943}
h2{margin:4px 0 0;font:700 clamp(21px,5vw,25px)/1.45 serif}header button{float:right;padding:0;width:32px;height:32px;font-size:20px;border-radius:50%;border:0}header span{font-size:13px;font-weight:600;letter-spacing:1px}
main{padding:18px 18px 0;overflow:auto;overscroll-behavior:contain}
nav{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:14px}
nav button{border:1px solid #dce9df;background:#f1f7f0;border-radius:12px;padding:10px 2px;font-size:14px}
nav button[aria-pressed=true]{background:#dcefe5;border-color:#268374;font-weight:bold}
form,footer,a{display:flex;align-items:center;gap:8px}
input{flex:1;min-width:0;cursor:text;font-size:16px;padding:10px 11px}
input:focus-visible{outline:2px solid #218278;outline-offset:-2px}
small{display:block;color:#5c716a;font-size:12px;margin:9px 0 14px}
p{margin:0 0 12px}article:not(:empty){padding:12px 0;border-top:1px solid #e6e2d6}article p:last-child{margin:0}article small{margin:0 0 8px}
a{text-decoration:none;color:inherit;padding:6px 0;font-weight:600;font-size:14px}a img{width:22%;border-radius:7px}a b{margin-left:auto;color:#b4450f}
footer{padding:14px 18px;background:#f5f1e5;justify-content:space-between;flex-shrink:0}footer small{margin:1px 0 0}footer strong{font-size:17px;user-select:all}footer button{font-size:14px;padding:8px 12px;border-color:#aacbc1;font-weight:600}
@media(max-width:500px){header{padding:16px}main{padding:14px 14px 0}footer{padding:12px 14px}}
@media(max-width:355px){nav button,footer button{font-size:13px}footer button{padding:7px}footer{font-size:13px}}
@media(max-height:500px){header{padding:8px 14px}header span{display:none}footer{padding:6px 14px}}
</style>
<button class="launch" aria-haspopup="dialog" aria-description="按年级和知识点查找物理课程"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M10 3Q11.5 11.5 20 13Q11.5 14.5 10 23Q8.5 14.5 0 13Q8.5 11.5 10 3M19 0Q20 4 24 5Q20 6 19 10Q18 6 14 5Q18 4 19 0"/></svg><span>AI <span class="extra">选课</span>助手</span></button>
<dialog aria-label="张专注物理 AI 选课助手"><header><button aria-label="关闭">×</button><span>张专注物理 · AI 选课助手</span><h2>孩子学物理，想问点什么？</h2></header>
<main><nav aria-label="家长常问"></nav><form><input maxlength="100" required aria-label="课程问题" placeholder="说说孩子的年级和难点"><button>提问</button></form>
<small>自填问题会发给 DeepSeek，请勿输入个人信息。</small>
<article aria-live="polite"></article></main>
<footer><div>张老师微信 <strong>wuli781</strong><small>加好友请备注「网站」</small></div><button>复制微信号</button></footer></dialog>`
const $=s=>root.querySelector(s),dialog=$('dialog'),out=$('article'),input=$('input')
$('.launch').onclick=()=>dialog.showModal()
$('header button').onclick=()=>dialog.close()
const add=(parent,tag,text)=>{const el=document.createElement(tag);el.textContent=text;parent.append(el);return el}
const copy=$('footer button')
copy.onclick=async()=>{try{await navigator.clipboard.writeText('wuli781');copy.textContent='已复制'}catch{copy.textContent='请长按微信号'}setTimeout(()=>copy.textContent='复制微信号',2200)}
let seq=0,context=''
function select(q){for(const b of root.querySelectorAll('nav button'))b.setAttribute('aria-pressed',String(b.textContent===q))}
dialog.onclose=()=>{seq++;context='';input.value='';out.replaceChildren();select('')}
const answers={
 price:'请加张老师微信，说明孩子的年级，确认对应的班次和费用。',
 signup:'加张老师微信，告诉我孩子的年级和教材版本，我会和你确认班次、费用和报名方式。',
 compare:'B 站公开课可以按章节选看。八下、九上系统课在千聊学习，配有讲义和练习。',
 result:'学习效果因人而异。可以先试听一讲，再让孩子独立做一道同类题，看看卡在哪一步。',
 fit:'先从最近学不懂的一节开始。告诉我孩子的年级和章节，我帮你找对应的课。'
}
const presets={'基础差怎么学？':'fit','哪里能免费试听？':'trial','系统课怎么上？':'compare','怎么报名？':'signup'}
function local(s){
const t=s.normalize('NFKC').replace(/\s+/g,'').replace(/初二|八年级|8年级/g,'八').replace(/初三|九年级|9年级/g,'九').replace(/高[一二三]/,'高中').replace(/下学期/,'下').replace(/上学期/,'上').replace(/灯泡?都?不亮|断路|短路/,'电路故障').replace(/家里.*电路/,'家庭电路').replace(/沉浮|漂浮/,'沉浮条件')
const grade=t.match(/高中|[八九][上下]?/)?.[0]||''
const lesson=t.match(/第?([0-9]{1,2}|[一二三四五六七八九十]{1,3})[讲节课]/)?.[1]
function serial(x){
 if(!x)return 0
 if(/^\d+$/.test(x))return +x
 const digits='零一二三四五六七八九'
 if(!x.includes('十'))return digits.indexOf(x)
 const [a,b]=x.split('十')
 return (a?digits.indexOf(a):1)*10+(b?digits.indexOf(b):0)
}
const no=serial(lesson)
const word=[...rows.map(r=>r.chapter),'家用电器','家庭电路','安全用电','电路故障','凸透镜','平面镜','透镜','电路','电压','电流','内能','密度','电阻','热机','杠杆','滑轮','磁场','摩擦力','惯性','速度','功率','串联','并联','电动机','发电机','阿基米德','沉浮条件','比热容','机械效率','焦耳定律','牛顿第一定律','滑动变阻器','滑动摩擦力','机械运动','声现象','折射','反射','浮力','压强','欧姆定律','功率','测量','机械能守恒'].filter(w=>w&&t.includes(w)).sort((a,b)=>b.length-a.length)[0]
const group=rows.filter(r=>r.grade.startsWith(grade))
const numbered=no&&grade?group.filter(r=>Number(r.title.match(/^第\s*(\d+)\s*讲/)?.[1])===no):[]
const exact=numbered.length===1&&grade.length===2
const list=numbered.length?numbered:group.filter(r=>word?r.title.includes(word)||r.chapter.includes(word):/^(八上|八下|九上|九下|高中)(课程|物理|目录)?$/.test(t)).sort((a,b)=>Number(b.title.includes(word))-Number(a.title.includes(word)))
if(word==='浮力')list.sort((a,b)=>['28','30','32'].reduce((d,n,i)=>d+(3-i)*(Number(b.title.includes(n))-Number(a.title.includes(n))),0))

const intent=/收费|多少钱|学费|价格/.test(t)?'price':/区别|免费|千聊/.test(t)?'compare':/报[名班课]|微信|联系|咨询|系统课|怎么报/.test(t)?'signup':/提分|保证|效果/.test(t)?'result':/基础差|怎么学/.test(t)?'fit':'find'
return {intent,list,grade,exact}
}
async function ask(q){
const id=++seq;select(q)
out.replaceChildren()
if(!q||/[0-9 -]{7,}|@|https?:|身份证|微信号是|我叫|学校是/.test(q)){add(out,'p','请只输入年级、物理知识点或课程问题。');return}
if(Object.hasOwn(presets,q)){
context=''
if(presets[q]==='trial'){add(out,'p','选一讲去 B 站试听，观看权限以 B 站为准。');for(const g of new Set(rows.map(r=>r.grade))){const r=rows.find(x=>x.grade===g&&x.exclusive===false);if(r){const a=add(out,'a',g+' · '+r.title+' ↗');a.href=r.url;a.target='_blank';a.rel='noopener'}}}
else add(out,'p',answers[presets[q]])
return
}
const query=(context&&/^(那|还有|然后|下一|要多少|怎么报|这个|学完|需要)/.test(q)?context+'；追问：':'')+q
context=q.slice(0,46)
input.value=''
add(out,'p','正在查找课程…')
let {list,intent,grade,exact}=local(query),ai=false
if(!exact)try{
const res=await fetch('https://zz-course-guide.zhangzhuanzhu.workers.dev/ask',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({q:query}),referrerPolicy:'no-referrer',credentials:'omit',signal:AbortSignal.timeout(4500)})
const data=await res.json()
if(data.mode==='ai'){
const selected=data.urls.map(u=>rows.find(r=>r.url===u&&r.grade.startsWith(grade))).filter(Boolean)
if(selected.length)list=[...new Set([...selected,...list])]
if(answers[data.intent])intent=data.intent
ai=true
}
}catch{}
if(seq!==id)return
out.replaceChildren()
add(out,'small',(ai?'AI 推荐':'本地匹配')+' · '+q)
if(answers[intent])add(out,'p',answers[intent])
if(/免费|试听/.test(q))list=list.filter(r=>r.exclusive===false)
if(list.length)add(out,'p','点击课程去 B 站观看。')
else if(!answers[intent])add(out,'p','还没找到对应课程。请补充年级和知识点，例如“八上凸透镜成像”。')
for(const r of list.slice(0,3)){
const a=add(out,'a','');a.href=r.url;a.target='_blank';a.rel='noopener noreferrer'
add(a,'img','').src=r.cover;add(a,'span',r.grade+' · '+r.title);add(a,'b','↗')
}
out.scrollTop=0
}
for(const q of Object.keys(presets))add($('nav'),'button',q).onclick=()=>ask(q)
$('form').onsubmit=e=>{e.preventDefault();ask(input.value.trim())}
})()
