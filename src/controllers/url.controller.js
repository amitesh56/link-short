const linkModel = require("../models/link.model")

const{nanoid} = require("nanoid/non-secure")

async function createUrl(req,res) {
    try {
        const ownerId = req.user.id
        const link = req.body.longlink
        const linkExisist = await linkModel.findOne({longlink : link})
        if(linkExisist){
            return res.status(200).json({
                shortlink : linkExisist.shortlink
            })
        }
        const id = nanoid(5)

        const result = await linkModel.create({
            longlink : link,
            shortlink : id,
            owner : ownerId
        })

        res.status(200).json({
            message : "short link is created",
            shortlink: result.shortlink
        })
        
    } catch (error) {
        res.status(500).json({
            message : error.message
        })
    }
}

async function redirectUrl(req,res) {
    try {
        const shortlink = req.params.shortcode
        if(!shortlink){
            return res.status(404).json({
                message : "no link exisist"
            })
        }
        const getLink = await linkModel.findOne({shortlink})
        if(!getLink){
            return res.status(404).json({
                message : "no redirected link exisist"
            })
        }
        res.redirect(getLink.longlink)
        
    } catch (error) {
        res.status(500).json({
            message : error.message
        })
    }
}

module.exports = {createUrl,redirectUrl}
