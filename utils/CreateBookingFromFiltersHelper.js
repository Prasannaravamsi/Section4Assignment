const { Page } = require("@playwright/test")

export async function createBookingFromFilters(page, bookingData) {
    await page.getByRole("textbox", { name: "Search events, venues…" }).fill(bookingData.searchText)
    await page.getByRole("combobox").first().selectOption({ value: bookingData.category })
    await page.getByRole("combobox").last().selectOption({ value: bookingData.city })
    await page.locator("#event-card").first().waitFor()
    const filteredCards = await page.locator("#event-card").filter({ hasText: bookingData.searchText })
    await filteredCards.locator("a#book-now-btn").waitFor()
    await filteredCards.locator("a#book-now-btn").click()
    for (let i = 1; i < bookingData.quantity; i++) {
        await page.locator(`button:has-text("+")`).click()
    }
    await page.locator("#customerName").fill(bookingData.customerName)
    await page.locator("#customer-email").fill(bookingData.customerEmail)
    await page.locator("#phone").fill(bookingData.phone)
    await page.locator("#confirm-booking").click()
    await page.locator("div.text-center").waitFor()
    const eventTitle = await page.locator("h1").textContent()
    const bookingRef = await page.locator(".booking-ref").textContent()
    const ticketCount = await page.locator("div.flex").filter({ hasText: "Tickets" }).locator(".font-medium").textContent()
    const totalText = await page.locator("div.flex").filter({ hasText: "Total" }).locator(".font-medium").textContent()
    const customerEmail=bookingData.customerEmail
    console.log(ticketCount)
    return { eventTitle, bookingRef, ticketCount, totalText, customerEmail}
}

module.exports = { createBookingFromFilters }