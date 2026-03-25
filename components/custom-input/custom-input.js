Component({
  options:{
    addGlobalClass: true
  },
  properties: {
    label: {
      type: String,
      value:""
    },
    placeholder: {
      type: String,
      value:""
    },
    type: {
      type: String,
      value: "text"
    },
    value: {
      type: String,
      value:""
    },
    name: {
      type: String,
      value:""
    },
    label: {
      type: String,
      value:""
    },
  },

  methods: {
    onInput(e) {
      this.triggerEvent("update", e.detail.value)
    }
  }
})
