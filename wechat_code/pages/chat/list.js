// pages/custom-chat/custom-chat.js
// 更新的啊
var that = this
const {
    chatAdd,
    addtime,
    chatSave,
    chathelper
} = require('../../api/index.js')


Page({

    /**
     * 页面的初始数据
     */
    data: {
        token:"",
        content: "",
        nowAddDate: "",
        chatHistory: "",
        currentIndex: "",
        isShow: false,
        serviceText: '转智能聊天',
        isChathelper: false,
        timer: null
    },


    onLoad(options) {
        // this.intelligentService()
    },
    onShow() {

    },
    /**
     * 生命周期函数--监听页面初次渲染完成
     */
    async onReady() {
        let token=wx.getStorageSync('token')
        if(token){
            const {
                data
            } = await addtime("addtime", "asc", 1000);
            this.dataFormat(data)
        }
        this.setData({token})

    },



    /**
     * 生命周期函数--监听页面隐藏
     */
    onHide() {
        clearInterval(this.data.timer);
        this.setData({
            timer: null
        })
        wx.reLaunch({
            url: "/pages/index/index"
        })
    },
    async sendTap() {
        if(!this.data.token){
            wx.showToast({
                title: '请登录后再操作',
                icon:'error'
            })
            return
        }
        var currentList
        var chatHistory = this.data.chatHistory
        const id = getApp().globalData.userInfo.id
        this.update(this.data.content, id)

        // setInterval(async () => {
        //     const {
        //         data
        //     } = await addtime("addtime", "asc", 1000);
        //     const currentList = data.list;
        //     if (currentList?.length > chatHistory?.length) {
        //         this.data.update = true
        //     } else {
        //         return;
        //     }
        // }, 1000);


        this.setData({
            content: "",
            isShow: false
        })
    },

    addTap() {
        if(!this.data.token){
            wx.showToast({
                title: '请登录后再操作',
                icon:'error'
            })
            return
        }
        this.setData({
            isShow: true
        })
    },
    selectFileTap() {

        this.setData({
            isShow: true
        })
        // this.data.timer = setInterval(async () => {
        //     const {
        //         data
        //     } = await addtime("addtime", "asc", 1000);
        //     this.dataFormat(data)
        // }, 1000)
        this.setData({
            timer: setInterval(async () => {
                const {
                    data
                } = await addtime("addtime", "asc", 1000);
                this.dataFormat(data)
            }, 1000)
        })
        wx.chooseImage({
            count: 1,
            sizeType: ['compressed'],
            sourceType: ['album', 'camera'],
            success: async (res) => {

                const tempFilePaths = res.tempFilePaths;
                // 本地临时图片的路径
                this.setData({
                    tempPath: tempFilePaths[0]
                })

                this.setData({
                    isShow: false
                })

                const baseURL = wx.getStorageSync('baseURL')
                wx.uploadFile({
                    url: `${baseURL}/file/upload`,
                    filePath: res.tempFilePaths[0],
                    name: 'file',
                    header: {
                        'Token': wx.getStorageSync('token')
                    },
                    success: async (uploadFileRes) => {
                        let result = JSON.parse(uploadFileRes.data);
                        if (result.code == 0) {
                            const id = wx.getStorageSync('id')
                            this.update('upload/' + result.file, id)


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
    async update(ask, id) {
        console.log("ask", ask);
        var currentList
        const personask = {
            ask: ask
        }
        await chatAdd(personask)
        var chatHistory = this.data.chatHistory
        const {
            data
        } = await addtime("addtime", "asc", 1000);
        this.dataFormat(data)

        // 如果只转人工是时候不用执行chathelper（）查找返回内容
        if (this.data.isChathelper) {
            let {
                data
            } = await chathelper(1, ask)
            setTimeout(async () => {
                if (data.list.length == 0) {
                    const reply = {
                        reply: "主人，小搏还不够聪明，无法理解您的意思！",
                        userid: getApp().globalData.userInfo.id
                    }
                    await chatSave(reply)
                } else {
                    const reply = {
                        reply: data?.list[0]?.reply,
                        userid: id
                    }
                    await chatSave(reply)
                }

            }, 1000)

        } else {
            // 人工聊天
        }
        this.setData({
            timer: setInterval(async () => {
                const {
                    data
                } = await addtime("addtime", "asc", 1000);
                var currentList = data.list;
                if (currentList?.length > chatHistory?.length) {
                    const {
                        data
                    } = await addtime("addtime", "asc", 1000)
                    this.dataFormat(data)
                } else {
                    return;
                }
            }, 2000)
        })
    },
    dataFormat(data) {
        const index = data.list.length - 1
        const url = wx.getStorageSync('baseURL') + '/'
        const result = data.list.map(item => {
            if (item.ask?.slice(-4) == '.jpg' || item.ask?.slice(-4) == '.png' || item.ask?.slice(-4) == '.avif') {
                const askUrl = url + item.ask
                item.ask = `<img src=\"${askUrl}\"  style="width: 30vw;height: 24vh;"  alt=\"图像\">`
            } else {
                item.ask = `<p>${item.ask}</p>`;
            }
            return item
        })
        const num = result.length - 1
        this.setData({
            chatHistory: result,
            currentIndex: `i` + num
        })
    },


    async intelligentService() {

        var chatHistory = this.data.chatHistory
        var isChathelper = !this.data.isChathelper
        this.setData({
            isShow: false,
            isChathelper
        })
        if (isChathelper) {
            await new Promise((resolve) => {
                this.setData({
                    serviceText: "转人工服务",
                    isChathelper: true
                }, resolve);
            });
            // 开启智能聊天
            const userid = getApp().globalData.userInfo.id
            const reply = {
                reply: "主人，我是您的智能助手小搏，请问有什么可以帮您！",
                userid
            }
            await chatSave(reply)
            const {
                data
            } = await addtime("addtime", "asc", 1000);
            this.dataFormat(data)
            clearInterval(this.data.timer);
            this.setData({
                timer: null
            })
            // 其他代码...
            console.log("zhi");
        } else {
            await new Promise((resolve) => {
                this.setData({
                    serviceText: "转智能聊天",
                    isChathelper: false
                }, resolve);
            });
            const reply = {
                reply: "您好，在线客服很高兴为您服务！",
                userid: getApp().globalData.userInfo.id
            }
            await chatSave(reply)
            const {
                data
            } = await addtime("addtime", "asc", 1000);
            this.dataFormat(data)
            // 人工聊天
            this.data.timer
            // 其他代码...
        }
    },
    /**
     * 生命周期函数--监听页面卸载
     */
    onUnload() {
        clearInterval(this.data.timer);
        this.setData({
            timer: null
        })
        wx.reLaunch({
            url: "/pages/index/index"
        })
    },

    /**
     * 页面相关事件处理函数--监听用户下拉动作
     */
    onPullDownRefresh() {

    },
    // intelligentChat(){},

    /**
     * 页面上拉触底事件的处理函数
     */
    onReachBottom() {

    },

    /**
     * 用户点击右上角分享
     */
    onShareAppMessage() {

    },

})