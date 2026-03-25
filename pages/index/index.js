const app = getApp();
Page({

  data: {
    login: "",
    password: ""
  },

  handleLogin(e) {
    console.log(e.detail);
    this.setData({
      login: e.detail
    })
  },

  handlePassword(e) {
    this.setData({
      password: e.detail
    })
  },

  handleSubmit() {
    console.log("login :", this.data.login)
    console.log("Password :", this.data.password)
    console.log("ok");
    if (!this.data.login || !this.data.password) {
      wx.showToast({
        title: "Champs obligatoires",
        icon: "none"
      })
      return
    }

    wx.showToast({
      title: "Connexion...",
      icon: "loading"
    })

    wx.request({
      url: 'http://192.168.1.13:3000/api/auth/login',
      method:"POST",
      data:this.data,
      success: (res)=>{
        if(res.data.succes){
          app.globalData.userConnected = res.data.user.nom
          wx.setStorageSync('accessToken', res.data.accesToken)
          wx.redirectTo({
            url: '/pages/liste/liste',
          })
        } else{
          console.log(res);
          wx.showToast({
            title: `${res.data.error}`,
            icon: "error"
          })
        }
      },
      fail:(e)=>{
        console.log("Echec lors de la connexxion:", e.statusCode);
      }
    })
  },
  onLoad(){
    wx.request({
      url: 'http://192.168.1.13:3000/',
      method:"GET",
      success: (res)=>{
        console.log(res);
      },
      fail:(e)=>{
        console.log("Echec lors de la connexxion:", e);
      }
    })
  }

})
