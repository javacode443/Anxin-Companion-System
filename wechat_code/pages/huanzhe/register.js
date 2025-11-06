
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
     huanzhezhanghao:'',
     huanzhemima:'',
     huanzhexingming:'',
    touxiang:'',
    tempPathtouxiang:'../../static/upload.png',
xingbieList:"男,女".split(','),
xingbieIndex:0,
     shoujihaoma:'',
     nianling:'',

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
if (this.data.huanzhezhanghao == "") {
wx.showToast({
title: '请输入患者账号',
icon: "none"
})
return;
}
if (this.data.huanzhemima == "") {
wx.showToast({
title: '请输入患者密码',
icon: "none"
})
return;
}
if (this.data.huanzhemima2=="") {
wx.showToast({
title: '请输入确认患者密码',
icon: "none"
})
return;
}
if (this.data.huanzhemima !== this.data.huanzhemima2) {
wx.showToast({
title: '患者密码与确认患者密码不一致!!',
icon: "none"
})
return;
}
if (this.data.shoujihaoma == "") {
wx.showToast({
title: '请输入手机号码',
icon: "none"
})
return;
}
        if (!utils.validata("shoujihaoma",this.data.shoujihaoma)) {
        wx.showToast({
            title: '请输入有效手机号码',
            icon: 'none'
        })
        return;
    }











    const regex = new RegExp(wx.getStorageSync("baseURL"), "g");
  const resultObj={
        huanzhezhanghao:this.data.huanzhezhanghao,
        huanzhemima:this.data.huanzhemima,
        huanzhexingming:this.data.huanzhexingming,
        touxiang:this.data.touxiang.replace(regex, ""),
        xingbie: this.data.xingbieList?.length ? this.data.xingbieList[this.data.xingbieIndex] : "",
        shoujihaoma:this.data.shoujihaoma,
        nianling:this.data.nianling,
  }
    const name="huanzhezhanghao"
    const password="huanzhemima"
    const res = await register("huanzhe", name, this.data[name],password , this.data[password], resultObj)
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