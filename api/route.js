const LOCAL_URL = "http://192.168.1.13:3000"

const ROUTES = {
  login: `${LOCAL_URL}/api/auth/login`,
  getAllTasks: `${LOCAL_URL}/api/task`,
}

module.exports = {
  LOCAL_URL,
  ROUTES
}