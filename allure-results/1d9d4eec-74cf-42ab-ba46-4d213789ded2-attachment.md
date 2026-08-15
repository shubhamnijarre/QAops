# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: demo.spec.js >> Place the order wit
- Location: tests\demo.spec.js:45:1

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.click: Test timeout of 30000ms exceeded.
Call log:
  - waiting for locator('[routerlink*=\'cart\']')
    - locator resolved to <button tabindex="0" _ngcontent-wmt-c33="" class="btn btn-custom" routerlink="/dashboard/cart">…</button>
  - attempting click action
    2 × waiting for element to be visible, enabled and stable
      - element is visible, enabled and stable
      - scrolling into view if needed
      - done scrolling
      - element is outside of the viewport
    - retrying click action
    - waiting 20ms
    2 × waiting for element to be visible, enabled and stable
      - element is visible, enabled and stable
      - scrolling into view if needed
      - done scrolling
      - element is outside of the viewport
    - retrying click action
      - waiting 100ms
    49 × waiting for element to be visible, enabled and stable
       - element is visible, enabled and stable
       - scrolling into view if needed
       - done scrolling
       - element is outside of the viewport
     - retrying click action
       - waiting 500ms

```

# Page snapshot

```yaml
- generic [ref=e3]:
  - navigation [ref=e5]:
    - generic [ref=e7]:
      - link "Automation Automation Practice":
        - /url: ""
        - generic [ref=e8] [cursor=pointer]:
          - heading "Automation" [level=3] [ref=e9]
          - paragraph [ref=e10]: Automation Practice
    - generic [ref=e12] [cursor=pointer]: 
    - link "Get Shortlisted by Recruiters - Take QA Skill Assessments on TechSmartHire" [ref=e13] [cursor=pointer]:
      - /url: https://techsmarthire.com/
    - list [ref=e14]:
      - listitem [ref=e15] [cursor=pointer]:
        - button " HOME" [ref=e16]:
          - generic [ref=e17]: 
          - text: HOME
      - listitem
      - listitem [ref=e18] [cursor=pointer]:
        - button " ORDERS" [ref=e19]:
          - generic [ref=e20]: 
          - text: ORDERS
      - listitem [ref=e21] [cursor=pointer]:
        - button " Cart" [ref=e22]:
          - generic [ref=e23]: 
          - text: Cart
      - listitem [ref=e24] [cursor=pointer]:
        - button "Sign Out" [ref=e25]:
          - generic [ref=e26]: 
          - text: Sign Out
  - text:    
  - generic [ref=e27]:
    - paragraph [ref=e28]: Home | Search
    - heading "Filters" [level=4] [ref=e30]
    - generic [ref=e31]:
      - textbox "search" [ref=e33]
      - generic [ref=e34]:
        - heading "Price Range" [level=6] [ref=e35]
        - generic [ref=e36]:
          - textbox "Min Price" [ref=e38]
          - textbox "Max Price" [ref=e40]
      - generic [ref=e41]:
        - heading "Categories" [level=6] [ref=e42]
        - generic [ref=e44]: 
        - generic [ref=e45]:
          - checkbox [ref=e46]
          - generic [ref=e47]: fashion
        - generic [ref=e48]:
          - checkbox [ref=e49]
          - generic [ref=e50]: electronics
        - generic [ref=e51]:
          - checkbox [ref=e52]
          - generic [ref=e53]: household
      - generic [ref=e54]:
        - heading "Sub Categories" [level=6] [ref=e55]
        - generic [ref=e57]: 
        - generic [ref=e58]:
          - checkbox [ref=e59]
          - generic [ref=e60]: t-shirts
        - generic [ref=e61]:
          - checkbox [ref=e62]
          - generic [ref=e63]: shirts
        - generic [ref=e64]:
          - checkbox [ref=e65]
          - generic [ref=e66]: shoes
        - generic [ref=e67]:
          - checkbox [ref=e68]
          - generic [ref=e69]: mobiles
        - generic [ref=e70]:
          - checkbox [ref=e71]
          - generic [ref=e72]: laptops
      - generic [ref=e73]:
        - heading "Search For" [level=6] [ref=e74]
        - generic [ref=e76]: 
        - generic [ref=e77]:
          - checkbox [ref=e78]
          - generic [ref=e79]: men
        - generic [ref=e80]:
          - checkbox [ref=e81]
          - generic [ref=e82]: women
  - generic [ref=e83]:
    - generic [ref=e84]:
      - generic [ref=e85]:
        - generic [ref=e86]: Showing 3 results |
        - generic [ref=e87]: User can only see maximum 9 products on a page
      - generic [ref=e88]:
        - generic [ref=e90]:
          - img [ref=e91]
          - generic [ref=e92]:
            - heading "ADIDAS ORIGINAL" [level=5] [ref=e93]
            - generic [ref=e95]: $ 11500
            - button "View" [ref=e96] [cursor=pointer]:
              - generic [ref=e97]: 
              - text: View
            - button " Add To Cart" [ref=e98] [cursor=pointer]:
              - generic [ref=e99]: 
              - text: Add To Cart
        - generic [ref=e101]:
          - img [ref=e102]
          - generic [ref=e103]:
            - heading "ZARA COAT 3" [level=5] [ref=e104]
            - generic [ref=e106]: $ 11500
            - button "View" [ref=e107] [cursor=pointer]:
              - generic [ref=e108]: 
              - text: View
            - button " Add To Cart" [ref=e109] [cursor=pointer]:
              - generic [ref=e110]: 
              - text: Add To Cart
        - generic [ref=e112]:
          - img [ref=e113]
          - generic [ref=e114]:
            - heading "iphone 13 pro" [level=5] [ref=e115]
            - generic [ref=e117]: $ 55000
            - button "View" [ref=e118] [cursor=pointer]:
              - generic [ref=e119]: 
              - text: View
            - button " Add To Cart" [ref=e120] [cursor=pointer]:
              - generic [ref=e121]: 
              - text: Add To Cart
    - list "Pagination" [ref=e126]:
      - listitem [ref=e127]:
        - text: «
        - generic [ref=e128]:
          - text: Previous
          - generic [ref=e129]: page
      - listitem [ref=e130]:
        - generic [ref=e131]: You're on page
        - text: "1"
      - listitem [ref=e132]:
        - generic [ref=e133]:
          - text: Next
          - generic [ref=e134]: page
        - text: »
  - generic [ref=e135]: Design and Developed By - Kunal Sharma
```

# Test source

```ts
  1  | class DashboardPage
  2  | {
  3  | constructor(page)
  4  | {
  5  |     this.page = page;
  6  |     this.products = page.locator(".card-body");
  7  |     this.productsText = page.locator(".card-body b");
  8  |     this.cart =  page.locator("[routerlink*='cart']");
  9  |     this.orders = page.locator("button[routerlink*='myorders']");
  10 | 
  11 | }
  12 | 
  13 | async searchProductAddCart(productName)
  14 | {
  15 |    
  16 |     const titles= await this.productsText.allTextContents();
  17 |     console.log(titles);
  18 |     const count = await this.products.count();
  19 |     for(let i =0; i < count; ++i)
  20 |     {
  21 |     if(await this.products.nth(i).locator("b").textContent() === productName)
  22 |     {
  23 |         //add to cart
  24 |         await this.products.nth(i).locator("text= Add To Cart").click();
  25 |         break;
  26 |      }
  27 |     }
  28 | }
  29 | 
  30 | async navigateToOrders()
  31 | {
  32 |     await this.orders.click();
  33 | }
  34 | 
  35 | 
  36 | async navigateToCart()
  37 | {
> 38 |     await this.cart.click();
     |                     ^ Error: locator.click: Test timeout of 30000ms exceeded.
  39 | }
  40 | 
  41 | }
  42 | module.exports = {DashboardPage};
```