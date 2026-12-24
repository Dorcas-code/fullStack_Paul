let customheaders = (req, res, next) => {
    res.setHeader("X-Powered-By", ".NET")
    res.setHeader("Acess-Control-Allow-Origin", "http://127.0.0.1:5173")
    /* // ? cors policy only allows specific url to send request to the server/backend */
    next()
}

module.exports = customheaders