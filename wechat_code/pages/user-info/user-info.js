const dateUtils = require('../../utils/defautils')
const menuData=require('../../utils/menu.js')
const {
SendverificationCode,
option,
follow,wxbind,wxunbind
} = require('../../api/login.js')
const {
levelOption,
sheng,
update,
session
} = require('../../api/index.js')
const utils = require("../../utils/index.js")
Page({
data: {
code:'',
openid:'',
tableName:"",
ro:{
},
yishengzhanghao:'',
yishengmima:'',
yishengxingming:'',
zhaopian:'../../static/upload.png',
tempPathzhaopian:'../../static/upload.png',
xingbieList:"男,女".split(','),
xingbieIndex:0,

lianxidianhua:'',
shanzhanglingyu:'',
keshi:'',
zhicheng:'',
huanzhezhanghao:'',
huanzhemima:'',
huanzhexingming:'',
touxiang:'../../static/upload.png',
tempPathtouxiang:'../../static/upload.png',
xingbieList:"男,女".split(','),
xingbieIndex:0,

shoujihaoma:'',
nianling:'',
peizhenyuanzhanghao:'',
denglumima:'',
peizhenyuanxingming:'',
zhaopian:'../../static/upload.png',
tempPathzhaopian:'../../static/upload.png',
zhiweileixing:'',
xingbieList:"男,女".split(','),
xingbieIndex:0,

lianxidianhua:'',
storeupnum:'',

registerContainerClass: "",
role:""

},

async onLoad() {

wx.login({
provider: 'weixin',
success: function (res) {
let code = res.code;
if (code) {
this.setData({
code
});
}
}.bind(this)
});
let tableName = wx.getStorageSync("nowTable");
const menu = menuData.default.list()
const name = wx.getStorageSync("role")
let role
menu.map(obj => {
if (name == obj.roleName) {
role = obj.tableName
}
})
this.setData({
role,
tableName
})
const  userInfo  = getApp().globalData.userInfo
const   baseURL= wx.getStorageSync('baseURL')+"/"
    let userInfoObj={}
    userInfoObj["yishengzhanghao"]= userInfo.yishengzhanghao==null?"":userInfo.yishengzhanghao
    userInfoObj["yishengmima"]= userInfo.yishengmima==null?"":userInfo.yishengmima
    userInfoObj["yishengxingming"]= userInfo.yishengxingming==null?"":userInfo.yishengxingming
userInfo['zhaopian']=userInfo?.zhaopian?.replace('upload','file')
this.setData({
zhaopian:baseURL+userInfo.zhaopian,
tempPathzhaopian:baseURL+userInfo.zhaopian,
})
this.data.xingbieList?.map((v, index) => {
    if (v ==  userInfo.xingbie) {
        this.setData({
                xingbieIndex: index
        })
    }
})
this.setData({
lianxidianhua: userInfo.lianxidianhua,
})
    userInfoObj["shanzhanglingyu"]= userInfo.shanzhanglingyu==null?"":userInfo.shanzhanglingyu
    userInfoObj["keshi"]= userInfo.keshi==null?"":userInfo.keshi
    userInfoObj["zhicheng"]= userInfo.zhicheng==null?"":userInfo.zhicheng
    userInfoObj["huanzhezhanghao"]= userInfo.huanzhezhanghao==null?"":userInfo.huanzhezhanghao
    userInfoObj["huanzhemima"]= userInfo.huanzhemima==null?"":userInfo.huanzhemima
    userInfoObj["huanzhexingming"]= userInfo.huanzhexingming==null?"":userInfo.huanzhexingming
userInfo['touxiang']=userInfo?.touxiang?.replace('upload','file')
this.setData({
touxiang:baseURL+userInfo.touxiang,
tempPathtouxiang:baseURL+userInfo.touxiang,
})
this.data.xingbieList?.map((v, index) => {
    if (v ==  userInfo.xingbie) {
        this.setData({
                xingbieIndex: index
        })
    }
})
this.setData({
shoujihaoma: userInfo.shoujihaoma,
})
    userInfoObj["nianling"]= userInfo.nianling==null?"":userInfo.nianling
    userInfoObj["peizhenyuanzhanghao"]= userInfo.peizhenyuanzhanghao==null?"":userInfo.peizhenyuanzhanghao
    userInfoObj["denglumima"]= userInfo.denglumima==null?"":userInfo.denglumima
    userInfoObj["peizhenyuanxingming"]= userInfo.peizhenyuanxingming==null?"":userInfo.peizhenyuanxingming
userInfo['zhaopian']=userInfo?.zhaopian?.replace('upload','file')
this.setData({
zhaopian:baseURL+userInfo.zhaopian,
tempPathzhaopian:baseURL+userInfo.zhaopian,
})
    userInfoObj["zhiweileixing"]= userInfo.zhiweileixing==null?"":userInfo.zhiweileixing
this.data.xingbieList?.map((v, index) => {
    if (v ==  userInfo.xingbie) {
        this.setData({
                xingbieIndex: index
        })
    }
})
this.setData({
lianxidianhua: userInfo.lianxidianhua,
})
    userInfoObj["storeupnum"]= userInfo.storeupnum==null?"":userInfo.storeupnum
    this.setData(
        userInfoObj
    )
//ss读取

},
async onShow() {
},
zhaopianTap() {
wx.chooseImage({
count: 1,
sizeType: ['compressed'],
sourceType: ['album', 'camera'],
success: async (res) => {
const tempFilePaths = res.tempFilePaths;
// 本地临时图片的路径
this.setData({
tempPathzhaopian: tempFilePaths[0]
})
// 上传网络图片
const  baseURL=  wx.getStorageSync("baseURL")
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



}
})
},
xingbieChange(e) {
const selectedIndex = e.detail.value;
this.setData({
xingbieIndex: selectedIndex,
});
},
async sendCodeHandler() {
if (!this.data.canSendCode) {
return;
}
if (this.data.lianxidianhua == "") {
wx.showToast({
title: '请输入联系电话',
icon: 'none'
})
return;
} else {
if (validatePhoneNumber(this.data.lianxidianhua) == false) {
wx.showToast({
title: '请输入有效联系电话',
icon: 'none'
})
return;
} else {
const res = await SendverificationCode("${tableName}", 'sendsms','lianxidianhua',  this.data.lianxidianhua)
this.setData({
smscode: res.data
})
}
}
this.setData({
canSendCode: false,
});
let time = this.data.countdown;
let timer = setInterval(() => {
time--;
this.setData({
countdown: time, // 更新倒计时的时间
});
if (time <= 0) {
clearInterval(timer); // 倒计时结束，清除定时器
this.setData({
buttonText: '发送验证码',
canSendCode: true,
countdown: 60
});
}
}, 1000);

},
touxiangTap() {
wx.chooseImage({
count: 1,
sizeType: ['compressed'],
sourceType: ['album', 'camera'],
success: async (res) => {
const tempFilePaths = res.tempFilePaths;
// 本地临时图片的路径
this.setData({
tempPathtouxiang: tempFilePaths[0]
})
// 上传网络图片
const  baseURL=  wx.getStorageSync("baseURL")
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
        touxiang: 'file/' + result.file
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



}
})
},
xingbieChange(e) {
const selectedIndex = e.detail.value;
this.setData({
xingbieIndex: selectedIndex,
});
},
async sendCodeHandler() {
if (!this.data.canSendCode) {
return;
}
if (this.data.shoujihaoma == "") {
wx.showToast({
title: '请输入手机号码',
icon: 'none'
})
return;
} else {
if (validatePhoneNumber(this.data.shoujihaoma) == false) {
wx.showToast({
title: '请输入有效手机号码',
icon: 'none'
})
return;
} else {
const res = await SendverificationCode("${tableName}", 'sendsms','shoujihaoma',  this.data.shoujihaoma)
this.setData({
smscode: res.data
})
}
}
this.setData({
canSendCode: false,
});
let time = this.data.countdown;
let timer = setInterval(() => {
time--;
this.setData({
countdown: time, // 更新倒计时的时间
});
if (time <= 0) {
clearInterval(timer); // 倒计时结束，清除定时器
this.setData({
buttonText: '发送验证码',
canSendCode: true,
countdown: 60
});
}
}, 1000);

},
zhaopianTap() {
wx.chooseImage({
count: 1,
sizeType: ['compressed'],
sourceType: ['album', 'camera'],
success: async (res) => {
const tempFilePaths = res.tempFilePaths;
// 本地临时图片的路径
this.setData({
tempPathzhaopian: tempFilePaths[0]
})
// 上传网络图片
const  baseURL=  wx.getStorageSync("baseURL")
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



}
})
},
xingbieChange(e) {
const selectedIndex = e.detail.value;
this.setData({
xingbieIndex: selectedIndex,
});
},
async sendCodeHandler() {
if (!this.data.canSendCode) {
return;
}
if (this.data.lianxidianhua == "") {
wx.showToast({
title: '请输入联系电话',
icon: 'none'
})
return;
} else {
if (validatePhoneNumber(this.data.lianxidianhua) == false) {
wx.showToast({
title: '请输入有效联系电话',
icon: 'none'
})
return;
} else {
const res = await SendverificationCode("${tableName}", 'sendsms','lianxidianhua',  this.data.lianxidianhua)
this.setData({
smscode: res.data
})
}
}
this.setData({
canSendCode: false,
});
let time = this.data.countdown;
let timer = setInterval(() => {
time--;
this.setData({
countdown: time, // 更新倒计时的时间
});
if (time <= 0) {
clearInterval(timer); // 倒计时结束，清除定时器
this.setData({
buttonText: '发送验证码',
canSendCode: true,
countdown: 60
});
}
}, 1000);

},
quitTap(){
let saveBaseURL = wx.getStorageSync('baseURL')

wx.clearStorageSync();
wx.setStorageSync('baseURL', saveBaseURL)
wx.reLaunch({
url: "/pages/login/login"
});
},
async  saveTap(){


const baseURL = wx.getStorageSync('baseURL') + "/"
const regex = new RegExp(baseURL, "g");
const resultObj={
yishengzhanghao:this.data.yishengzhanghao,
yishengmima:this.data.yishengmima,
yishengxingming:this.data.yishengxingming,
zhaopian:this.data.zhaopian.replace(regex, ""),
xingbie:this.data.xingbieIndex ? this.data.xingbieList[this.data.xingbieIndex] : "",
lianxidianhua:this.data.lianxidianhua,
shanzhanglingyu:this.data.shanzhanglingyu,
keshi:this.data.keshi,
zhicheng:this.data.zhicheng,
huanzhezhanghao:this.data.huanzhezhanghao,
huanzhemima:this.data.huanzhemima,
huanzhexingming:this.data.huanzhexingming,
touxiang:this.data.touxiang.replace(regex, ""),
xingbie:this.data.xingbieIndex ? this.data.xingbieList[this.data.xingbieIndex] : "",
shoujihaoma:this.data.shoujihaoma,
nianling:this.data.nianling,
peizhenyuanzhanghao:this.data.peizhenyuanzhanghao,
denglumima:this.data.denglumima,
peizhenyuanxingming:this.data.peizhenyuanxingming,
zhaopian:this.data.zhaopian.replace(regex, ""),
zhiweileixing:this.data.zhiweileixing,
xingbie:this.data.xingbieIndex ? this.data.xingbieList[this.data.xingbieIndex] : "",
lianxidianhua:this.data.lianxidianhua,
storeupnum:this.data.storeupnum,
id:getApp().globalData.userInfo.id

}
const res = await update(this.data.role, resultObj)
if (res.code == 0) {
const userInfoRes = await session(this.data.role)
if (userInfoRes.code == 0) {
getApp().globalData.userInfo = userInfoRes.data
wx.reLaunch({
url: '/pages/center/center',
})
}
} else {
wx.showToast({
title: res.msg,
icon: "none"
})
}

},
async   getSession(){
let res = await session(this.data.role)
getApp().globalData.userInfo=res.data
this.setData({
openid:res.data.openid
})
}
});