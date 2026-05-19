const {Page}=require("@playwright/test")

async function openBookingDetailFromCard(card) {
    await card.locator("button:has-text('View Details')").click()
}
module.exports={openBookingDetailFromCard}