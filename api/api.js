const get = (path, data = {}) => {
  return new Promise((resolve, reject) => {
    wx.request({
      url: path,
      method: "GET",
      header: {
        'Authorization': 'Bearer ' + wx.getStorageSync('accessToken'),
        'Content-Type': 'application/json'
      },
      data,
      success: (res) => {
        if (res.data.succes) {
          resolve(res.data)
        } else {
          reject(res)
        }
      },
      fail: (err) => {
        reject(err)
      }
    })
  })
}

module.exports = {
  get
}