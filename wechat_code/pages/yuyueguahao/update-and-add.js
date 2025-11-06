// pages/edit/edit.js
const {
detail,
option,
update,
add,
list,
follow,
faceMatch,
session,
rubbish,
levelOption,
baiduIdentify
} = require("../../api/index.js")

const des = require('../../utils/des.js')
const utils = require("../../utils/index.js")

Page({

/**
* 页面的初始数据
*/
data: {
imgIcon: "../../static/upload.png",
editStatus: false,
baseURL:'',
sessionReadArr:[],
                                                    
detailList: null,
id: "",
cross:"",
ruleForm:{},
userid:getApp().globalData.userInfo.id,
userInfo:getApp().globalData.userInfo,
ro:{
},

yuyuebianhao:"",
yishengzhanghao:"",
yishengxingming:"",
keshi:"",
guahaofei:"",
renshu: '1',
yuyueshijian:"请选择时间",
showyuyueshijian:false,
huanzhezhanghao:"",
huanzhexingming:"",
sfsh: '待审核',
},


/**
* 生命周期函数--监听页面加载
*/
async onLoad(options) {
let userid
if (options?.id) {
this.setData({
    editStatus: true
})

}
let nowTable = wx.getStorageSync("nowTable");
const res = await session(nowTable)
if(res.data.code==0){
getApp().globalData.userInfo=res?.data
userid = res?.data.id
this.setData({
    userid
})

}

let baseURL =wx.getStorageSync('baseURL') + '/'
const id = getApp().globalData.detailId
this.setData({
refid:id,
baseURL
})
//人脸识别
                                                    

let  ro=this.data.ro
if(options?.cross){
var obj = wx.getStorageSync('crossObj');
let refobjempty={}
for (var o in obj){
    
                    if(o=='yuyuebianhao'){
                                                                                                refobjempty["yuyuebianhao"]=obj[o]
                                ro.yuyuebianhao = true;
                continue;
            }else{
                                                                                                refobjempty["yuyuebianhao"]=this.getUUID()
                            }

            
                    if(o=='yishengzhanghao'){
                                                                                                refobjempty["yishengzhanghao"]=obj[o]
                                ro.yishengzhanghao = true;
                continue;
            }else{
                            }

            
                    if(o=='yishengxingming'){
                                                                                                refobjempty["yishengxingming"]=obj[o]
                                ro.yishengxingming = true;
                continue;
            }else{
                            }

            
                    if(o=='keshi'){
                                                                                                refobjempty["keshi"]=obj[o]
                                ro.keshi = true;
                continue;
            }else{
                            }

            
                    if(o=='guahaofei'){
                                                                                                refobjempty["guahaofei"]=obj[o]
                                ro.guahaofei = true;
                continue;
            }else{
                            }

            
                    if(o=='renshu'){
                                                                                                refobjempty["renshu"]=obj[o]
                                ro.renshu = true;
                continue;
            }else{
                            }

            
                    if(o=='yuyueshijian'){
                                                                                                refobjempty["yuyueshijian"]=obj[o]
                                ro.yuyueshijian = true;
                continue;
            }else{
                            }

            
                    if(o=='huanzhezhanghao'){
                                                                                                refobjempty["huanzhezhanghao"]=obj[o]
                                ro.huanzhezhanghao = true;
                continue;
            }else{
                            }

            
                    if(o=='huanzhexingming'){
                                                                                                refobjempty["huanzhexingming"]=obj[o]
                                ro.huanzhexingming = true;
                continue;
            }else{
                            }

            
            
                    if(o=='jiwangbingshi'){
                                                                                                refobjempty["jiwangbingshi"]=obj[o]
                                ro.jiwangbingshi = true;
                continue;
            }else{
                            }

            
            
            }
                                                                
let  statusColumnName=wx.getStorageSync('statusColumnName');
statusColumnName=statusColumnName.replace('[',"").replace(']',"");
this.setData({
    ro,
    cross:options?.cross,
    statusColumnName
})
this.setData(refobjempty)
}

if(id){
// 如果上一级页面传递了id，获取改id数据信息
const   data=getApp().globalData.detailList


const url = wx.getStorageSync("baseURL") + "/"
    const detailList = data
    let  objtemp= {
detailList,
'ro.yuyuebianhao':true,
yuyuebianhao: data.yuyuebianhao ? data.yuyuebianhao  : this.getUUID(),
yishengzhanghao: data.yishengzhanghao,
yishengxingming: data.yishengxingming,
keshi: data.keshi,
guahaofei: data.guahaofei,
renshu: '1',

yuyueshijian:utils.getCurrentDate("yMDhms"),
huanzhezhanghao: data.huanzhezhanghao,
huanzhexingming: data.huanzhexingming,
ispay: '未支付',

jiwangbingshi: data.jiwangbingshi,
sfsh: '待审核',

shhf: data.shhf,
}
this.data.editStatus? getApp().globalData.editorContent=data.jiwangbingshi:""
this.setData(objtemp);

//ss读取
let h = this.data
let c = this.data
this.setData({
});

}else {
this.setData({
yuyuebianhao: this.getUUID(),
})
}



// ss读取
let sessionReadArr=[]
let huanzhezhanghao= getApp().globalData.userInfo.huanzhezhanghao
ro.huanzhezhanghao=true
this.setData({
huanzhezhanghao,
})
sessionReadArr.push('huanzhezhanghao')
let huanzhexingming= getApp().globalData.userInfo.huanzhexingming
ro.huanzhexingming=true
this.setData({
huanzhexingming,
})
sessionReadArr.push('huanzhexingming')
ro.renshu=true

this.setData({
cross:options?.cross,
ro,
id,
sessionReadArr

})








    this.setData({
            yuyueshijian:utils.getCurrentDate("yMDhms")
    })







},
getUUID () {
return new Date().getTime();
},
onUnload: function () {
console.log('页面被卸载，执行销毁操作');
},
onShow() {

},


















































































onyuyueshijianTap(){
this.setData({
showyuyueshijian: true,
})

},
yuyueshijianTap(e) {
this.setData({
yuyueshijian: e.detail.data
})

let c = this.data;
let h = this.data;
},















































    shhfInput(e){
    this.setData({
            shhf: e.detail.value // 每次输入变化时更新文本框的值
    });},







        shhfInput(e) {
        this.setData({
                shhf: e.detail.value // 每次输入变化时更新文本框的值
        });
    },






async submit() {
let that = this
var query = wx.createSelectorQuery();







if(this.data.yuyueshijian?.includes("请选择") || this.data.yuyueshijian==""){
wx.showToast({
icon: "none",
title: `预约时间不能为空`,
})
return
}













const baseURL = wx.getStorageSync('baseURL') + "/"
const regex = new RegExp(baseURL, "g");
const obj={
yuyuebianhao: this.data. yuyuebianhao,
yishengzhanghao: this.data. yishengzhanghao,
yishengxingming: this.data. yishengxingming,
keshi: this.data. keshi,
guahaofei: this.data. guahaofei,
renshu: this.data. renshu,
yuyueshijian: this.data. yuyueshijian,
huanzhezhanghao: this.data. huanzhezhanghao,
huanzhexingming: this.data. huanzhexingming,
ispay: this.data.ispay ? this.data.ispay : "未支付",
jiwangbingshi: getApp().globalData.editorContent,
sfsh:this.data.sfsh,
}
const detailId= getApp().globalData.detailId
const tableName= `yuyueguahao`

//跨表计算判断
var obj2;
var  ruleForm=obj
obj2 = ruleForm
this.data.refid==""? ruleForm['refid']= getApp().globalData.detailId:""
ruleForm['userid']=getApp().globalData.userInfo.id
var userInfo=getApp().globalData.userInfo
obj2 = wx.getStorageSync('crossObj');
var table = wx.getStorageSync('crossTable');
const targetrenshu_6 = ruleForm.renshu ? ruleForm.renshu : this.data.renshu;
if((parseFloat(obj2[targetrenshu_6]) - parseFloat(ruleForm[targetrenshu_6])) < 0){
wx.showToast({
icon: "none",
title: '可挂号人数不足',
});
return;
}


const sessionReadArr=this.data.sessionReadArr
const phonePattern = /^\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}$/;
const mobilePattern = /^(?:\+?86)?1[3-9]\d{9}$/;
const emailPattern = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;
const idPattern = /^[1-9]\d{5}(18|19|20)\d{2}(0[1-9]|1[0-2])(0[1-9]|[1-2]\d|3[0-1])\d{3}[\dxX]$/;
const urlPattern = /^(http|https):\/\/[\w\-]+(\.[\w\-]+)+[/#?]?.*$/;




































































































let jiwangbingshi=  getApp().globalData.editorContent
ruleForm['jiwangbingshi']=getApp().globalData.editorContent
if(jiwangbingshi==='' ){
wx.showToast({
icon: "none",
title: `既往病史不能为空`,
})
return
}






















//更新跨表属性
var crossuserid;
var crossrefid;
var crossoptnum;

if(this.data.cross) {
wx.setStorageSync('crossCleanType', true);
var statusColumnName = wx.getStorageSync('statusColumnName');
var statusColumnValue = wx.getStorageSync('statusColumnValue');
if (statusColumnName != '') {
obj2 = wx.getStorageSync('crossObj');
if (!statusColumnName.startsWith("[")) {
for (var o in obj2) {
if (statusColumnName.includes(o)){
obj2[o] = statusColumnValue;
}

}
var table = wx.getStorageSync('crossTable');
obj2.renshu
obj2.renshu - this.data.renshu
await update(table, obj2)
} else {

crossuserid =getApp().globalData.userInfo.id
crossrefid =  this.data.id
crossoptnum = wx.getStorageSync('statusColumnName');
crossoptnum = crossoptnum.replace(/\[/, "").replace(/\]/, "");
}
}
}
this.data.cross ? (crossrefid = obj2.id, crossuserid =getApp().globalData.userInfo.id) : ""
ruleForm?.crossrefid==undefined? ( ruleForm["crossrefid"] = obj2.id, ruleForm["crossuserid"] =getApp().globalData.userInfo.id ): "";
ruleForm?.shhf?ruleForm.shhf=this.data.shhf:''
if(crossrefid && crossuserid) {
ruleForm['crossuserid'] =obj2.id
ruleForm['crossrefid'] =getApp().globalData.userInfo.id

this.setData({
ruleForm
})
let params = {
page: 1,
limit: 10,
crossuserid: crossuserid,
crossrefid: crossrefid,
}
const tips = wx.getStorageSync('tips')
let corssRes = await list(`yuyueguahao`, params)
crossoptnum = wx.getStorageSync('statusColumnName');
crossoptnum = crossoptnum.match(/\d+/g);
if (corssRes?.data?.total >= parseInt(crossoptnum)) {
wx.showToast({
icon: "none",
title: tips,
})
wx.removeStorageSync('crossCleanType');
return ;
}
else {


//跨表计算













obj2 = wx.getStorageSync('crossObj');
var table = wx.getStorageSync('crossTable');
obj2.renshu
obj2.renshu - this.data.renshu
await update(table, obj2)

if (ruleForm.id ) {
await update(`yuyueguahao`, ruleForm)
}
else {
await add(`yuyueguahao`, ruleForm)
}
}


}
else {


//跨表计算
obj2 = wx.getStorageSync('crossObj');
var table = wx.getStorageSync('crossTable');
obj2.renshu
obj2.renshu - this.data.renshu
await update(table, obj2)
if (ruleForm.id || this.data.editStatus) {
this.data.editStatus?ruleForm['id']= getApp().globalData.detailId:""
await update(`yuyueguahao`, ruleForm)
}
else {
await add(`yuyueguahao`, ruleForm)
}
}
getApp().globalData.editorContent=''
wx.showToast({
title: '提交成功',
icon: "none"
})
const preId = getApp().globalData.detailId

if(table){
let res = await detail(table, preId)
if(res.code==0){
getApp().globalData.detailList = res.data
}

}



wx.navigateBack({
delta: 1,
complete: () => {
// 触发事件通知，传递需要更新的数据
const pages = getCurrentPages();
if (pages.length >= 1) {
const prePage = pages[pages.length - 1];
prePage.onLoad(); //
}
}
})













},
onHide() {

},

/**
* 生命周期函数--监听页面卸载
*/
onUnload() {

},


/**
* 页面相关事件处理函数--监听用户下拉动作
*/
onPullDownRefresh() {

},

/**
* 页面上拉触底事件的处理函数
*/
onReachBottom() {

},

/**
* 用户点击右上角分享
*/
onShareAppMessage() {

}
})