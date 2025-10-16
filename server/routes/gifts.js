import express from 'express'
import GiftsController from '../controllers/gifts.js'

const router = express.Router()

router.get('/', GiftsController.getGifts)
router.get('/:giftId', GiftsController.getGiftById)
router.post('/', GiftsController.createGift)
router.delete('/:giftId', GiftsController.deleteGift)
router.patch('/:giftId', GiftsController.updateGift)

export default router