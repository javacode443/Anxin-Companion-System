
const dateUtils = require('../../utils/defautils')
const utils = require("../../utils/index.js")
const {
SendverificationCode,
register,
option,
    smscode,
follow
} = require('../../api/login.js')
const {
    levelOption,
    sheng,
} = require('../../api/index.js')
Page({
data: {
     yishengzhanghao:'',
     yishengmima:'',
     yishengxingming:'',
    zhaopian:'',
    tempPathzhaopian:'../../static/upload.png',
xingbieList:"男,女".split(','),
xingbieIndex:0,
     lianxidianhua:'',
     shanzhanglingyu:'',
     keshi:'',
     zhicheng:'',

    registerContainerClass: "",

},

async onLoad() {












},
onUnload() {
},
async onShow() {





    this.setData({
            xingbieList:  "男,女".split(',')
    })







},







async  register(){
if (this.data.yishengzhanghao == "") {
wx.showToast({
title: '请输入医生账号',
icon: "none"
})
return;
}
if (this.data.yishengmima == "") {
wx.showToast({
title: '请输入医生密码',
icon: "none"
})
return;
}
if (this.data.yishengmima2=="") {
wx.showToast({
title: '请输入确认医生密码',
icon: "none"
})
return;
}
if (this.data.yishengmima !== this.data.yishengmima2) {
wx.showToast({
title: '医生密码与确认医生密码不一致!!',
icon: "none"
})
return;
}
if (this.data.lianxidianhua == "") {
wx.showToast({
title: '请输入联系电话',
icon: "none"
})
return;
}
        if (!utils.validata("lianxidianhua",this.data.lianxidianhua)) {
        wx.showToast({
            title: '请输入有效联系电话',
            icon: 'none'
        })
        return;
    }













    const regex = new RegExp(wx.getStorageSync("baseURL"), "g");
  const resultObj={
        yishengzhanghao:this.data.yishengzhanghao,
        yishengmima:this.data.yishengmima,
        yishengxingming:this.data.yishengxingming,
        zhaopian:this.data.zhaopian.replace(regex, ""),
        xingbie: this.data.xingbieList?.length ? this.data.xingbieList[this.data.xingbieIndex] : "",
        lianxidianhua:this.data.lianxidianhua,
        shanzhanglingyu:this.data.shanzhanglingyu,
        keshi:this.data.keshi,
        zhicheng:this.data.zhicheng,
  }
    const name="yishengzhanghao"
    const password="yishengmima"
    const res = await register("yisheng", name, this.data[name],password , this.data[password], resultObj)
if (res.code == 0) {
wx.navigateTo({
url: '../login/login',
})
} else {
wx.showToast({
title: res.msg,
icon: "none"
})
}

}



});