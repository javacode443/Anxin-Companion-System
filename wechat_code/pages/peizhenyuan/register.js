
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
     peizhenyuanzhanghao:'',
     denglumima:'',
     peizhenyuanxingming:'',
    zhaopian:'',
    tempPathzhaopian:'../../static/upload.png',
     zhiweileixing:'',
xingbieList:"男,女".split(','),
xingbieIndex:0,
     lianxidianhua:'',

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
if (this.data.peizhenyuanzhanghao == "") {
wx.showToast({
title: '请输入陪诊员账号',
icon: "none"
})
return;
}
if (this.data.denglumima == "") {
wx.showToast({
title: '请输入登录密码',
icon: "none"
})
return;
}
if (this.data.denglumima2=="") {
wx.showToast({
title: '请输入确认登录密码',
icon: "none"
})
return;
}
if (this.data.denglumima !== this.data.denglumima2) {
wx.showToast({
title: '登录密码与确认登录密码不一致!!',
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
        peizhenyuanzhanghao:this.data.peizhenyuanzhanghao,
        denglumima:this.data.denglumima,
        peizhenyuanxingming:this.data.peizhenyuanxingming,
        zhaopian:this.data.zhaopian.replace(regex, ""),
        zhiweileixing:this.data.zhiweileixing,
        xingbie: this.data.xingbieList?.length ? this.data.xingbieList[this.data.xingbieIndex] : "",
        lianxidianhua:this.data.lianxidianhua,
  }
    const name="peizhenyuanzhanghao"
    const password="denglumima"
    const res = await register("peizhenyuan", name, this.data[name],password , this.data[password], resultObj)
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