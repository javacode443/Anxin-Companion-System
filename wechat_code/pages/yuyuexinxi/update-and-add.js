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

peizhenyuanzhanghao:"",
peizhenyuanxingming:"",
zhiweileixing:"",
huanzhezhanghao:"",
huanzhexingming:"",
peizhendengjiIndex: 0,
peizhendengjiList: [],
peizhenfeiyong:"",
yuyueshijian:"请选择时间",
showyuyueshijian:false,
tijiaoshijian:"请选择时间",
showtijiaoshijian:false,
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
                                                const peizhendengjires = await option('peizhendengji/peizhendengji')
this.setData({
peizhendengjiList: peizhendengjires.data
})


let  ro=this.data.ro
if(options?.cross){
var obj = wx.getStorageSync('crossObj');
let refobjempty={}
for (var o in obj){
    
                    if(o=='peizhenyuanzhanghao'){
                                                                                                refobjempty["peizhenyuanzhanghao"]=obj[o]
                                ro.peizhenyuanzhanghao = true;
                continue;
            }else{
                            }

            
                    if(o=='peizhenyuanxingming'){
                                                                                                refobjempty["peizhenyuanxingming"]=obj[o]
                                ro.peizhenyuanxingming = true;
                continue;
            }else{
                            }

            
                    if(o=='zhiweileixing'){
                                                                                                refobjempty["zhiweileixing"]=obj[o]
                                ro.zhiweileixing = true;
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

            
                    if(o=='peizhendengji'){
                                                                                                refobjempty["peizhendengji"]=obj[o]
                                ro.peizhendengji = true;
                continue;
            }else{
                            }

            
                    if(o=='peizhenfeiyong'){
                                                                                                refobjempty["peizhenfeiyong"]=obj[o]
                                ro.peizhenfeiyong = true;
                continue;
            }else{
                            }

            
                    if(o=='yuyueshijian'){
                                                                                                refobjempty["yuyueshijian"]=obj[o]
                                ro.yuyueshijian = true;
                continue;
            }else{
                            }

            
                    if(o=='tijiaoshijian'){
                                                                                                refobjempty["tijiaoshijian"]=obj[o]
                                ro.tijiaoshijian = true;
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
peizhendengjires.data.map((item, index) => {
if (item == data.peizhendengji) {
this.setData({
peizhendengjiIndex: index,
peizhendengji: item
})
this.getfollow("peizhendengji","peizhendengji",item,"peizhenfeiyong")
}else if (this.data.peizhendengjiList.length == 1) {
this.setData({
peizhendengjiIndex: 0,
peizhendengji: v
})
}
})




const url = wx.getStorageSync("baseURL") + "/"
    const detailList = data
    let  objtemp= {
detailList,
peizhenyuanzhanghao: data.peizhenyuanzhanghao,
peizhenyuanxingming: data.peizhenyuanxingming,
zhiweileixing: data.zhiweileixing,
huanzhezhanghao: data.huanzhezhanghao,
huanzhexingming: data.huanzhexingming,
peizhendengji: data.peizhendengji,
yuyueshijian:utils.getCurrentDate("yMDhms"),
tijiaoshijian:utils.getCurrentDate("yMDhms"),
sfsh: '待审核',

shhf: data.shhf,
ispay: '未支付',

}
this.setData(objtemp);

//ss读取
let h = this.data
let c = this.data
this.setData({
});

}else {
this.setData({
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
ro.peizhenfeiyong=true

this.setData({
cross:options?.cross,
ro,
id,
sessionReadArr

})










    this.setData({
            tijiaoshijian:utils.getCurrentDate("yMDhms")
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










































































            async getfollow(refTable, refColumn, refColumnValue, suiColumnName) {
            const {
                data
            } = await follow(`${refTable}/${refColumn}`, refColumnValue)
            let tempObj = {};
            tempObj[suiColumnName] = data[suiColumnName];
            this.setData(tempObj);
        },
            
    async peizhendengjiChange(e) {
        const selectedIndex = e.detail.value;
        let  peizhendengji=this.data.peizhendengjiList[selectedIndex]
        this.setData({
                peizhendengjiIndex: selectedIndex,
                peizhendengji
        });
        const {
            data
        } = await follow('peizhendengji/peizhendengji', peizhendengji)
                                                                                                                                                            if(data.peizhenfeiyong){
                    this.setData({
                            peizhenfeiyong:data.peizhenfeiyong
                    })
                }
                                                                                                                        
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









ontijiaoshijianTap(){
this.setData({
showtijiaoshijian: true,
})

},
tijiaoshijianTap(e) {
this.setData({
tijiaoshijian: e.detail.data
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

if(this.data.tijiaoshijian?.includes("请选择") || this.data.tijiaoshijian==""){
wx.showToast({
icon: "none",
title: `提交时间不能为空`,
})
return
}










const baseURL = wx.getStorageSync('baseURL') + "/"
const regex = new RegExp(baseURL, "g");
const obj={
peizhenyuanzhanghao: this.data. peizhenyuanzhanghao,
peizhenyuanxingming: this.data. peizhenyuanxingming,
zhiweileixing: this.data. zhiweileixing,
huanzhezhanghao: this.data. huanzhezhanghao,
huanzhexingming: this.data. huanzhexingming,
peizhendengji: this.data. peizhendengji,
peizhenfeiyong: this.data. peizhenfeiyong,
yuyueshijian: this.data. yuyueshijian,
tijiaoshijian: this.data. tijiaoshijian,
sfsh:this.data.sfsh,
ispay: this.data.ispay ? this.data.ispay : "未支付",
}
const detailId= getApp().globalData.detailId
const tableName= `yuyuexinxi`

//跨表计算判断
var obj2;
var  ruleForm=obj
obj2 = ruleForm
this.data.refid==""? ruleForm['refid']= getApp().globalData.detailId:""
ruleForm['userid']=getApp().globalData.userInfo.id
var userInfo=getApp().globalData.userInfo


const sessionReadArr=this.data.sessionReadArr
const phonePattern = /^\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}$/;
const mobilePattern = /^(?:\+?86)?1[3-9]\d{9}$/;
const emailPattern = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;
const idPattern = /^[1-9]\d{5}(18|19|20)\d{2}(0[1-9]|1[0-2])(0[1-9]|[1-2]\d|3[0-1])\d{3}[\dxX]$/;
const urlPattern = /^(http|https):\/\/[\w\-]+(\.[\w\-]+)+[/#?]?.*$/;










if(!this.data.peizhenyuanxingming ){
wx.showToast({
icon: "none",
title: `陪诊员姓名不能为空`,
})
return
}










if(!this.data.zhiweileixing ){
wx.showToast({
icon: "none",
title: `职位类型不能为空`,
})
return
}




























if(!this.data.peizhendengji ){
wx.showToast({
icon: "none",
title: `陪诊等级不能为空`,
})
return
}






if(this.data.peizhendengjiList[this.data.peizhendengjiIndex]==undefined ){
wx.showToast({
icon: "none",
title: `陪诊等级不能为空`,
})
return
}




if(!this.data.peizhenfeiyong ){
wx.showToast({
icon: "none",
title: `陪诊费用不能为空`,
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
let corssRes = await list(`yuyuexinxi`, params)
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













if (ruleForm.id ) {
await update(`yuyuexinxi`, ruleForm)
}
else {
await add(`yuyuexinxi`, ruleForm)
}
}


}
else {


//跨表计算
if (ruleForm.id || this.data.editStatus) {
this.data.editStatus?ruleForm['id']= getApp().globalData.detailId:""
await update(`yuyuexinxi`, ruleForm)
}
else {
await add(`yuyuexinxi`, ruleForm)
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