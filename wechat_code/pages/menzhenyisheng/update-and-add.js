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

yishengzhanghaoIndex: 0,
yishengzhanghaoList: [],
yishengxingming:"",
lianxidianhua:"",
zhaopian:"",
keshi:"",
keyueshijian:"",
guahaofei:"",
renshu:"",
storeupnum: '0',
        jianjie:"",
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
                                            const yishengzhanghaores = await option('yisheng/yishengzhanghao')
this.setData({
yishengzhanghaoList: yishengzhanghaores.data
})


let  ro=this.data.ro
if(options?.cross){
var obj = wx.getStorageSync('crossObj');
let refobjempty={}
for (var o in obj){
    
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

            
                    if(o=='lianxidianhua'){
                                                                                                refobjempty["lianxidianhua"]=obj[o]
                                ro.lianxidianhua = true;
                continue;
            }else{
                            }

            
                    if(o=='zhaopian'){
                                    refobjempty['zhaopianPath']=baseURL+ obj[o].split(",")[0]
                                ro.zhaopian = true;
                continue;
            }else{
                            }

            
                    if(o=='keshi'){
                                                                                                refobjempty["keshi"]=obj[o]
                                ro.keshi = true;
                continue;
            }else{
                            }

            
                    if(o=='keyueshijian'){
                                                                                                refobjempty["keyueshijian"]=obj[o]
                                ro.keyueshijian = true;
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

            
                    if(o=='jianjie'){
                                                                                                refobjempty["jianjie"]=obj[o]
                                ro.jianjie = true;
                continue;
            }else{
                            }

            
                    if(o=='storeupnum'){
                                                                                                refobjempty["storeupnum"]=obj[o]
                                ro.storeupnum = true;
                continue;
            }else{
                            }

            
                    if(o=='userid'){
                                                                                                refobjempty["userid"]=obj[o]
                                ro.userid = true;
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
yishengzhanghaores.data.map((item, index) => {
if (item == data.yishengzhanghao) {
this.setData({
yishengzhanghaoIndex: index,
yishengzhanghao: item
})
this.getfollow("yisheng","yishengzhanghao",item,"yishengxingming")
this.getfollow("yisheng","yishengzhanghao",item,"lianxidianhua")
}else if (this.data.yishengzhanghaoList.length == 1) {
this.setData({
yishengzhanghaoIndex: 0,
yishengzhanghao: v
})
}
})




const url = wx.getStorageSync("baseURL") + "/"
    const detailList = data
    let  objtemp= {
detailList,
yishengzhanghao: data.yishengzhanghao,
zhaopian:data?.zhaopian?.split(',')[0],
zhaopianPath:baseURL+data?.zhaopian?.split(',')[0],
keshi: data.keshi,
keyueshijian: data.keyueshijian,
guahaofei: data.guahaofei,
renshu: data.renshu,
jianjie: data.jianjie,
storeupnum: '0',

userid: data.userid,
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
let yishengzhanghao= getApp().globalData.userInfo.yishengzhanghao
ro.yishengzhanghao=true
this.setData({
yishengzhanghao,
})
sessionReadArr.push('yishengzhanghao')
let yishengxingming= getApp().globalData.userInfo.yishengxingming
ro.yishengxingming=true
this.setData({
yishengxingming,
})
sessionReadArr.push('yishengxingming')
let lianxidianhua= getApp().globalData.userInfo.lianxidianhua
ro.lianxidianhua=true
this.setData({
lianxidianhua,
})
sessionReadArr.push('lianxidianhua')
let zhaopian= getApp().globalData.userInfo.zhaopian
ro.zhaopian=true
this.setData({
zhaopian,
})
sessionReadArr.push('zhaopian')
let keshi= getApp().globalData.userInfo.keshi
ro.keshi=true
this.setData({
keshi,
})
sessionReadArr.push('keshi')

this.setData({
cross:options?.cross,
ro,
id,
sessionReadArr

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
            
    async yishengzhanghaoChange(e) {
        const selectedIndex = e.detail.value;
        let  yishengzhanghao=this.data.yishengzhanghaoList[selectedIndex]
        this.setData({
                yishengzhanghaoIndex: selectedIndex,
                yishengzhanghao
        });
        const {
            data
        } = await follow('yisheng/yishengzhanghao', yishengzhanghao)
                                                        if(data.yishengxingming){
                    this.setData({
                            yishengxingming:data.yishengxingming
                    })
                }
                                                if(data.lianxidianhua){
                    this.setData({
                            lianxidianhua:data.lianxidianhua
                    })
                }
                                                                                                                                                                                    
    },



















uploadzhaopian() {
    wx.chooseImage({
        count: 1,
        sizeType: ['compressed'],
        sourceType: ['album', 'camera'],
        success: async (res) => {
            const tempFilePaths = res.tempFilePaths;
// 本地临时图片的路径
            this.setData({
                    zhaopianPath: tempFilePaths[0]
            })
            let _this = this;
// 上传网络图片
            const baseURL = wx.getStorageSync('baseURL')
            wx.uploadFile({
                url: `${baseURL}/file/upload`,
                filePath: res.tempFilePaths[0],
                name: 'file',
                header: {
                    'Token': wx.getStorageSync('token')
                },
                success: (uploadFileRes) => {
                    let result = JSON.parse(uploadFileRes.data);
// result.file是上传成功为网络图片的名称
                    if (result.code == 0) {
this.setData({
zhaopian: 'file/' + result.file
})
                    } else {
                        wx.showToast({
                            title: result.msg,
                            icon: 'none',
                            duration: 2000
                        });
                    }
                }
            })

            this.setData({
                face: tempFilePaths[0]
            });

        }
    })
},








uploadzhaopian() {
wx.chooseImage({
count: 1,
sizeType: ['compressed'],
sourceType: ['album', 'camera'],
success: async (res) => {
const tempFilePaths = res.tempFilePaths;
// 本地临时图片的路径
this.setData({
zhaopianPath: tempFilePaths[0]
})
let _this = this;
// 上传网络图片
const baseURL = wx.getStorageSync('baseURL')
wx.uploadFile({
url: `${baseURL}/file/upload`,
filePath: res.tempFilePaths[0],
name: 'file',
header: {
'Token': wx.getStorageSync('token')
},
success: (uploadFileRes) => {
let result = JSON.parse(uploadFileRes.data);
// result.file是上传成功为网络图片的名称
if (result.code == 0) {
this.setData({
zhaopian: 'file/' + result.file
})
} else {
wx.showToast({
title: result.msg,
icon: 'none',
duration: 2000
});
}
}
})

this.setData({
face: tempFilePaths[0]
});

}
})
},






































    jianjieInput(e){
    this.setData({
            jianjie: e.detail.value // 每次输入变化时更新文本框的值
    });},







        jianjieInput(e) {
        this.setData({
                jianjie: e.detail.value // 每次输入变化时更新文本框的值
        });
    },
























async submit() {
let that = this
var query = wx.createSelectorQuery();
// 在 Page 中的某个方法中调用

query.select('#jianjie').boundingClientRect();
query.exec(function (res) {
//res就是 所有标签为v1的元素的信息 的数组
that.setData({
jianjie: res[0].dataset.info
})
})


















const baseURL = wx.getStorageSync('baseURL') + "/"
const regex = new RegExp(baseURL, "g");
const obj={
yishengzhanghao: this.data. yishengzhanghao,
yishengxingming: this.data. yishengxingming,
lianxidianhua: this.data. lianxidianhua,
zhaopian:this.data.zhaopian?.replace(regex, ""),
keshi: this.data. keshi,
keyueshijian: this.data. keyueshijian,
guahaofei: this.data. guahaofei,
renshu: this.data. renshu,
storeupnum: this.data. storeupnum,
userid: this.data. userid,
jianjie:this.data. jianjie,
}
const detailId= getApp().globalData.detailId
const tableName= `menzhenyisheng`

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






if(this.data.yishengzhanghaoList[this.data.yishengzhanghaoIndex]==undefined ){
wx.showToast({
icon: "none",
title: `医生账号不能为空`,
})
return
}















const valuelianxidianhua = this.data.lianxidianhua;

if (!mobilePattern.test(valuelianxidianhua)) {
wx.showToast({
icon: "none",
title: `联系电话应输入手机格式`,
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
let corssRes = await list(`menzhenyisheng`, params)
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
await update(`menzhenyisheng`, ruleForm)
}
else {
await add(`menzhenyisheng`, ruleForm)
}
}


}
else {


//跨表计算
if (ruleForm.id || this.data.editStatus) {
this.data.editStatus?ruleForm['id']= getApp().globalData.detailId:""
await update(`menzhenyisheng`, ruleForm)
}
else {
await add(`menzhenyisheng`, ruleForm)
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