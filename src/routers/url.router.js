const express = require("express")
const urlcontroler = require("../controllers/url.controller")
const tokenAuth = require("../middleware/auth.middleware")

const router = express.Router()

router.post("/create-link",tokenAuth,urlcontroler.createUrl)
router.get("/:shortcode",urlcontroler.redirectUrl)



module.exports = router