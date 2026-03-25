Component({
  options:{
    addGlobalClass: true
  },
  
  properties: {
    background: {
      type: String,
      value: ""
    },

    btnSize: {
      type: String,
      value: ""
    },
    color: {
      type: String,
      value: ""
    },
    text: {
      type: String,
      value: ""
    }
  },

  methods: {
    onTap() {
      this.triggerEvent("click")
    }
  }
})
