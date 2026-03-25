Page({

  data: {
    search: "",

    tasks: [],
  },

  onLoad() {
    wx.request({
      url: 'http://192.168.1.13:3000/api/tasks',
      header: {
        'Authorization': 'Bearer ' + wx.getStorageSync('accessToken'),
        'Content-Type': 'application/json'
      },
      method:"GET",
      data:this.data,
      success: (res)=>{
        if(res.data.succes){
          this.setData({
            tasks:res.data.data.OMtasks
          })
          console.log(this.data.tasks);
        }
        console.log(res);
      },
      fail:(e)=>{
        console.log("Echec lors de la connexxion:", e);
      }
    })
  },

  handleSearch(e) {
    const value = e.detail.toLowerCase()

    const filtered = this.data.tasks.filter(task =>
      task.title.toLowerCase().includes(value)
    )

    this.setData({
      search: value,
      filteredTasks: filtered
    })
  },

  addTask() {
    wx.showToast({
      title: "Ajouter tâche",
      icon: "none"
    })
  },

  handleLogout(e){
    wx.redirectTo({
      url: '/pages/index/index',
    })
  }

})
