WISHME — STARTER PROJECT
========================

এটি WishMe ওয়েবসাইটের প্রথম Starter Version।
এতে আছে:
- Home page
- Create Wish form
- Unique Wish ID
- Netlify Functions
- Netlify Blobs-এ Wish সংরক্ষণ
- Shareable Wish viewer page

এখনও যোগ করা হয়নি:
- Admin login/dashboard
- Premium payment/approval
- PIN protection
- User account/dashboard
- Image upload
এগুলো পরের ধাপে যোগ হবে। এই Starter-এ গোপন/ব্যক্তিগত তথ্য লিখবে না।

ANDROID থেকে DEPLOY
-------------------
1. ZIP Extract করো।
2. GitHub-এ wishme নামে Repository তৈরি করো।
3. GitHub-এর Add file > Upload files দিয়ে Extract করা ফোল্ডারের ভেতরের সব ফাইল/ফোল্ডার upload করো।
4. Commit changes চাপো।
5. Netlify > Add new project > Import an existing project > GitHub।
6. wishme Repository বেছে নাও।
7. Build command ফাঁকা রাখো; Publish directory "." রাখো।
8. Deploy করো।
9. Netlify site-এর Functions/Blobs সুবিধা চালু আছে কি না যাচাই করো। Netlify Blobs সাধারণত deploy context-এ স্বয়ংক্রিয়ভাবে কাজ করে।

গুরুত্বপূর্ণ:
এটি Starter, production-ready পূর্ণাঙ্গ প্ল্যাটফর্ম নয়। Public Wish link যার কাছে থাকবে সে Wish-এর লেখা দেখতে পারবে। PIN ও Admin security যোগ করার আগে Premium/payment চালু করবে না।
