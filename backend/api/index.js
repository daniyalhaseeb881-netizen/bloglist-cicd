const mongoose = require('mongoose')
const app = require('../app')

module.exports = async (req, res) => {
  if (mongoose.connection.readyState === 0) {
    await mongoose.connect(process.env.MONGODB_URI)
  } else if (mongoose.connection.readyState === 2) {
    await mongoose.connection.asPromise()
  }
  return app(req, res)
}