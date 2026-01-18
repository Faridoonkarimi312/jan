    /* ---------- Sample Data ---------- */
        const products = [
            { id: 1, title: 'تکسی شهری', category: 'CARS', price: '۳۷۰۰ دالر افغ', image: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=400&h=250&fit=crop', seller: 'احمد', phone: '0799123456' },
            { id: 2, title: 'چگونه به پوهنتون ترکیه اپلای کنیم ؟', category: 'EVERYTHING ELSE', price: '۰ افغ', image: 'https://flagcdn.com/w320/tr.png', seller: 'علی', phone: '0788654321' },
            { id: 3, title: 'موتر سایکل', category: 'MOTORCYCLES', price: '۱۱۰۰۰ افغ', image: 'https://images.unsplash.com/photo-1558981359-219d6364c9c8?w=400&h=250&fit=crop', seller: 'کریم', phone: '0777987654' },
            { id: 4, title: 'لپ تاپ Dell', category: 'ELECTRONICS', price: '۴۵۰۰۰ افغ', image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400&h=250&fit=crop', seller: 'رحیم', phone: '0766543210' },
            { id: 5, title: 'موبایل سامسونگ', category: 'ELECTRONICS', price: '۲۵۰۰۰ افغ', image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&h=250&fit=crop', seller: 'نادر', phone: '0755432109' }
        ];

        const people = [
            { id: 1, name: 'ZainOo Rustami', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop', following: false },
            { id: 2, name: 'Mandawi Team', avatar: 'https://play-lh.googleusercontent.com/wUu7B7Av3OCKElvQKrin4IeWgYCzR8D6EeaX7BOU6symZKpS5J77_iQN_Fgx6pMUqhxJOoV7rmpDcKZbTzgduw=w480-h960-rw', following: false },
            { id: 3, name: 'Ahmad Brand', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop', following: true },
            { id: 4, name: 'Yousuf Momand', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop', following: false }
        ];

        const categories = [
            { name: 'وسایل نقلیه', icon: 'fa-car', subcategories: ['موترها', 'موترسیکلت‌ها', 'سایکل‌ها', 'موتر باربری', 'پرزه جات', 'وسایل دیگر'] },
            { name: 'الکترونیک', icon: 'fa-mobile-alt', subcategories: ['موبایل', 'لپ تاپ', 'تبلت', 'کامپیوتر', 'لوازم جانبی'] },
            { name: 'مد و لباس', icon: 'fa-tshirt', subcategories: ['لباس مردانه', 'لباس زنانه', 'لباس بچه‌گانه', 'کفش', 'ساعت'] },
            { name: 'خانه و فرنیچر', icon: 'fa-couch', subcategories: ['مبلمان', 'لوازم آشپزخانه', 'دکوراسیون', 'الکترونیک خانگی'] },
            { name: 'کتاب‌ها و تعلیم', icon: 'fa-book', subcategories: ['کتاب درسی', 'کتاب داستان', 'لوازم التحریر', 'کورس‌های آموزشی'] },
            { name: 'ملکیت', icon: 'fa-home', subcategories: ['خانه', 'آپارتمان', 'زمین', 'دفتر کار'] },
            { name: 'خوراکه', icon: 'fa-utensils', subcategories: ['میوه و سبزیجات', 'غذای آماده', 'شیرینی', 'نوشیدنی'] },
            { name: 'حیوانات خانگی', icon: 'fa-paw', subcategories: ['سگ', 'گربه', 'پرنده', 'ماهی', 'لوازم حیوانات'] },
            { name: 'بچگان و اسباب‌بازی', icon: 'fa-baby', subcategories: ['اسباب‌بازی', 'لباس کودک', 'لوازم نوزاد'] }
        ];

        const ads = [
            { id: 1, seller: 'فریدون', description: 'بهترین وباکیفت ترین موترسایکل', image: 'https://images.unsplash.com/photo-1558981359-219d6364c9c8?w=600&h=400&fit=crop', time: '2 months ago', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop' },
            { id: 2, seller: 'Yousuf Momand', description: 'بخاری گازی اوکراینا دست دوم جنس اصلی به ضمانت با قیمت بسیار مناسب فقط دو ماه استفاده شده است.', image: 'https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=600&h=400&fit=crop', time: '1 month ago', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop' },
            { id: 3, seller: 'احمد', description: 'موبایل آیفون ۱۳ پرو مکس ۲۵۶ گیگ کارتن باز نشده', image: 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=600&h=400&fit=crop', time: '3 days ago', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop' }
        ];

        /* ---------- Render Functions ---------- */
        function renderProducts() {
            const container = document.getElementById('products-container');
            container.innerHTML = products.map(product => `
                <div class="product-card" onclick="showProductDetail(${product.id})">
                    <img src="${product.image}" alt="${product.title}" class="product-image">
                    <div class="product-info">
                        <div class="product-category">${product.category}</div>
                        <div class="product-title">${product.title}</div>
                        <div class="product-price">${product.price}</div>
                    </div>
                </div>
            `).join('');
        }

        function renderPeople() {
            const container = document.getElementById('people-container');
            container.innerHTML = people.map(person => `
                <div class="person-card">
                    <img src="${person.avatar}" alt="${person.name}" class="person-avatar">
                    <div class="person-name">${person.name}</div>
                    <button class="follow-btn ${person.following ? 'following' : ''}" onclick="toggleFollow(${person.id}, event)">
                        ${person.following ? 'دنبال شده' : 'دنبال کردن'}
                    </button>
                </div>
            `).join('');
        }

        function renderCategories() {
            const container = document.getElementById('category-list');
            container.innerHTML = categories.map((cat, index) => `
                <div>
                    <div class="category-item" onclick="toggleSubcategories(${index})">
                        <div class="category-item-content">
                            <div class="category-icon"><i class="fas ${cat.icon}"></i></div>
                            <span class="category-name">${cat.name}</span>
                        </div>
                        <i class="fas fa-chevron-left category-arrow"></i>
                    </div>
                    <div class="subcategory-list" id="subcategory-${index}">
                        ${cat.subcategories.map(sub => `
                            <div class="subcategory-item" onclick="filterByCategory('${sub}')">${sub}</div>
                        `).join('')}
                    </div>
                </div>
            `).join('');
        }

        function renderAds() {
            const container = document.getElementById('ads-container');
            container.innerHTML = ads.map(ad => `
                <div class="ad-card" onclick="showAdDetail(${ad.id})">
                    <div class="ad-header">
                        <img src="${ad.avatar}" alt="${ad.seller}" class="ad-avatar">
                        <div class="ad-seller-info">
                            <div class="ad-seller-name">${ad.seller}</div>
                            <div class="ad-description">${ad.description}</div>
                        </div>
                    </div>
                    <div class="ad-image-container">
                        <img src="${ad.image}" alt="Ad" class="ad-image">
                        <span class="ad-time">${ad.time}</span>
                    </div>
                </div>
            `).join('');
        }

        /* ---------- Navigation ---------- */
        function navigateTo(page) {
            document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
            document.getElementById(`${page}-page`).classList.add('active');
            closeMobileMenu();
        }

        function toggleMobileMenu() {
            document.getElementById('mobileMenu').classList.toggle('show');
        }

        function closeMobileMenu() {
            document.getElementById('mobileMenu').classList.remove('show');
        }

        function toggleSubcategories(index) {
            const subList = document.getElementById(`subcategory-${index}`);
            const catItem = subList.previousElementSibling;
            subList.classList.toggle('show');
            catItem.classList.toggle('expanded');
        }

        function toggleFollow(personId, event) {
            event.stopPropagation();
            const person = people.find(p => p.id === personId);
            person.following = !person.following;
            renderPeople();
            showToast(person.following ? 'دنبال شد' : 'لغو دنبال کردن');
        }

        function showProductDetail(productId) {
            const product = products.find(p => p.id === productId);
            const modalContent = `
                <img src="${product.image}" alt="${product.title}" class="product-detail-image">
                <div class="product-detail-info">
                    <div class="product-detail-title">${product.title}</div>
                    <div class="product-detail-price">${product.price}</div>
                    <div class="product-detail-desc">این محصول با کیفیت عالی و قیمت مناسب برای فروش قرار داده شده است. برای اطلاعات بیشتر با فروشنده تماس بگیرید.</div>
                    <div class="seller-info-box">
                        <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop" alt="Seller" class="seller-avatar">
                        <div class="seller-details">
                            <div class="seller-name">${product.seller}</div>
                            <div class="seller-phone">${product.phone}</div>
                        </div>
                        <button class="contact-btn" onclick="showToast('در حال تماس...')"><i class="fas fa-phone"></i> تماس</button>
                    </div>
                </div>
            `;
            openModal(modalContent, false);
        }

        function showAdDetail(adId) {
            const ad = ads.find(a => a.id === adId);
            const modalContent = `
                <img src="${ad.image}" alt="Ad" class="product-detail-image">
                <div class="product-detail-info">
                    <div class="product-detail-title">${ad.description}</div>
                    <div class="seller-info-box">
                        <img src="${ad.avatar}" alt="${ad.seller}" class="seller-avatar">
                        <div class="seller-details">
                            <div class="seller-name">${ad.seller}</div>
                            <div class="seller-phone">${ad.time}</div>
                        </div>
                        <button class="contact-btn" onclick="showToast('پیام ارسال شد')"><i class="fas fa-comment"></i> پیام</button>
                    </div>
                </div>
            `;
            openModal(modalContent, false);
        }

        function showAddProduct() {
            document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
            document.getElementById('add-product-page').classList.add('active');
        }

        function hideAddProduct() {
            navigateTo('home');
        }

        function toggleCategoryDropdown() {
            document.getElementById('category-dropdown').classList.toggle('show');
        }

        function selectCategory(category) {
            document.getElementById('selected-category').textContent = category;
            document.getElementById('selected-category').style.color = 'var(--text-dark)';
            document.getElementById('category-dropdown').classList.remove('show');
        }

        function triggerImageUpload() {
            document.getElementById('image-upload').click();
        }

        document.getElementById('image-upload').addEventListener('change', function(e) {
            const preview = document.getElementById('image-preview');
            preview.innerHTML = '';
            Array.from(e.target.files).forEach(file => {
                const reader = new FileReader();
                reader.onload = function(event) {
                    const img = document.createElement('img');
                    img.src = event.target.result;
                    img.style.cssText = 'width: 80px; height: 80px; object-fit: cover; border-radius: 12px;';
                    preview.appendChild(img);
                };
                reader.readAsDataURL(file);
            });
        });

        function submitProduct() {
            const title = document.getElementById('product-title').value;
            const price = document.getElementById('product-price').value;
            const phone = document.getElementById('product-phone').value;
            if (!title || !price || !phone) {
                showToast('لطفا فیلدهای ضروری را پر کنید');
                return;
            }
            products.unshift({
                id: products.length + 1,
                title: title,
                category: document.getElementById('selected-category').textContent.toUpperCase(),
                price: price + ' افغ',
                image: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=400&h=250&fit=crop',
                seller: 'فریدون',
                phone: phone
            });
            renderProducts();
            showToast('محصول با موفقیت ثبت شد');
            hideAddProduct();
            document.getElementById('product-title').value = '';
            document.getElementById('product-desc').value = '';
            document.getElementById('product-price').value = '';
            document.getElementById('product-phone').value = '';
            document.getElementById('product-address').value = '';
            document.getElementById('selected-category').textContent = 'دسته اصلی را انتخاب کنید';
            document.getElementById('selected-category').style.color = 'var(--text-light)';
            document.getElementById('image-preview').innerHTML = '';
        }

        function submitContact() {
            const name = document.getElementById('contact-name').value;
            const email = document.getElementById('contact-email').value;
            const message = document.getElementById('contact-message').value;
            if (!name || !email || !message) {
                showToast('لطفا همه فیلدها را پر کنید');
                return;
            }
            showToast('پیام شما ارسال شد، بزودی پاسخ می‌دهیم');
            document.getElementById('contact-name').value = '';
            document.getElementById('contact-email').value = '';
            document.getElementById('contact-message').value = '';
            navigateTo('home');
        }

        function openNotifications() {
            document.getElementById('notification-panel').classList.add('show');
        }

        function closeNotifications() {
            document.getElementById('notification-panel').classList.remove('show');
        }

        function openMessages() {
            const modalContent = `
                <div class="modal-header">
                    <span class="modal-title">پیام‌ها</span>
                    <span class="modal-close" onclick="closeModalDirect()">&times;</span>
                </div>
                <div class="modal-body">
                    <div style="text-align: center; padding: 40px; color: var(--text-gray);">
                        <i class="far fa-comment-dots" style="font-size: 48px; margin-bottom: 16px;"></i>
                        <p>پیامی وجود ندارد</p>
                    </div>
                </div>
            `;
            openModal(modalContent, true);
        }

        function openModal(content, hasHeader) {
            document.getElementById('modal-content').innerHTML = content;
            document.getElementById('modal-overlay').classList.add('show');
        }

        function closeModal(event) {
            if (event.target === event.currentTarget) {
                document.getElementById('modal-overlay').classList.remove('show');
            }
        }

        function closeModalDirect() {
            document.getElementById('modal-overlay').classList.remove('show');
        }

        function showToast(message) {
            const toast = document.getElementById('toast');
            toast.textContent = message;
            toast.classList.add('show');
            setTimeout(() => toast.classList.remove('show'), 2500);
        }

        function showLogoutConfirm() {
            const modalContent = `
                <div class="modal-header">
                    <span class="modal-title">خروج از حساب</span>
                    <span class="modal-close" onclick="closeModalDirect()">&times;</span>
                </div>
                <div class="modal-body">
                    <p style="text-align: center; color: var(--text-gray);">آیا مطمئن هستید که می‌خواهید از حساب خود خارج شوید؟</p>
                </div>
                <div class="modal-footer">
                    <button class="btn btn-secondary" onclick="closeModalDirect()">انصراف</button>
                    <button class="btn btn-danger" onclick="logout()">خروج</button>
                </div>
            `;
            openModal(modalContent, true);
        }

        function logout() {
            closeModalDirect();
            showToast('با موفقیت خارج شدید');
            navigateTo('home');
        }

        function showLanguageModal() {
            const modalContent = `
                <div class="modal-header">
                    <span class="modal-title">انتخاب زبان</span>
                    <span class="modal-close" onclick="closeModalDirect()">&times;</span>
                </div>
                <div class="modal-body">
                    <div class="select-option" onclick="selectLanguage('فارسی')" style="border-radius: 8px;"><i class="fas fa-check" style="color: var(--primary); margin-left: 10px;"></i> فارسی</div>
                    <div class="select-option" onclick="selectLanguage('پشتو')" style="border-radius: 8px;">پشتو</div>
                    <div class="select-option" onclick="selectLanguage('English')" style="border-radius: 8px;">English</div>
                </div>
            `;
            openModal(modalContent, true);
        }

        function selectLanguage(lang) {
            closeModalDirect();
            showToast(`زبان به ${lang} تغییر کرد`);
        }

        function showNotificationSettings() {
            const currentStatus = document.getElementById('notification-status').textContent;
            const isOn = currentStatus === 'On';
            const modalContent = `
                <div class="modal-header">
                    <span class="modal-title">تنظیمات اطلاعیه</span>
                    <span class="modal-close" onclick="closeModalDirect()">&times;</span>
                </div>
                <div class="modal-body">
                    <div style="display: flex; justify-content: space-between; align-items: center; padding: 12px 0;">
                        <span>فعال کردن اطلاعیه</span>
                        <label style="position: relative; display: inline-block; width: 50px; height: 28px;">
                            <input type="checkbox" id="notif-toggle" ${isOn ? 'checked' : ''} style="opacity: 0; width: 0; height: 0;">
                            <span style="position: absolute; cursor: pointer; top: 0; left: 0; right: 0; bottom: 0; background-color: ${isOn ? 'var(--primary)' : '#ccc'}; transition: 0.4s; border-radius: 28px;" onclick="toggleNotification()"></span>
                            <span style="position: absolute; content: ''; height: 20px; width: 20px; left: ${isOn ? '26px' : '4px'}; bottom: 4px; background-color: white; transition: 0.4s; border-radius: 50%;"></span>
                        </label>
                    </div>
                </div>
            `;
            openModal(modalContent, true);
        }

        function toggleNotification() {
            const status = document.getElementById('notification-status');
            const newStatus = status.textContent === 'Off' ? 'On' : 'Off';
            status.textContent = newStatus;
            closeModalDirect();
            showToast(`اطلاعیه ${newStatus === 'On' ? 'فعال' : 'غیرفعال'} شد`);
        }

        function showEditProfile() {
            const modalContent = `
                <div class="modal-header">
                    <span class="modal-title">ویرایش پروفایل</span>
                    <span class="modal-close" onclick="closeModalDirect()">&times;</span>
                </div>
                <div class="modal-body">
                    <div style="text-align: center; margin-bottom: 20px;">
                        <div style="width: 80px; height: 80px; border-radius: 50%; background: var(--bg-light); display: inline-flex; align-items: center; justify-content: center; margin-bottom: 10px;">
                            <i class="fas fa-user" style="font-size: 32px; color: var(--text-light);"></i>
                        </div>
                        <div style="color: var(--primary); cursor: pointer;">تغییر عکس پروفایل</div>
                    </div>
                    <div style="margin-bottom: 16px;">
                        <input type="text" value="فریدون" placeholder="نام" style="width: 100%; padding: 14px; border: 1px solid var(--border); border-radius: 12px; font-family: inherit; font-size: 16px;">
                    </div>
                    <div style="margin-bottom: 16px;">
                        <input type="email" value="janfaridoon936@gmail.com" placeholder="ایمیل" style="width: 100%; padding: 14px; border: 1px solid var(--border); border-radius: 12px; font-family: inherit; font-size: 16px;">
                    </div>
                </div>
                <div class="modal-footer">
                    <button class="btn btn-secondary" onclick="closeModalDirect()">انصراف</button>
                    <button class="btn btn-primary" onclick="saveProfile()">ذخیره</button>
                </div>
            `;
            openModal(modalContent, true);
        }

        function saveProfile() {
            closeModalDirect();
            showToast('پروفایل ذخیره شد');
        }

        function filterByCategory(category) {
            showToast(`نمایش: ${category}`);
            navigateTo('cart');
        }

        function showPage(page) {
            const pageNames = {
                'favorites': 'علاقه‌مندی‌ها',
                'history': 'تاریخچه',
                'wishlist': 'لیست آرزوها',
                'addresses': 'آدرس‌ها',
                'payment': 'پرداخت',
                'wallet': 'کیف پول',
                'preferences': 'ترجیحات',
                'location': 'موقعیت',
                'help': 'کمک و پشتیبانی',
                'faq': 'سوالات متداول'
            };
            const modalContent = `
                <div class="modal-header">
                    <span class="modal-title">${pageNames[page]}</span>
                    <span class="modal-close" onclick="closeModalDirect()">&times;</span>
                </div>
                <div class="modal-body">
                    <div style="text-align: center; padding: 40px; color: var(--text-gray);">
                        <i class="fas fa-box-open" style="font-size: 48px; margin-bottom: 16px;"></i>
                        <p>این بخش به زودی فعال می‌شود</p>
                    </div>
                </div>
            `;
            openModal(modalContent, true);
        }

        /* ---------- Initialize ---------- */
        document.addEventListener('DOMContentLoaded', () => {
            renderProducts();
            renderPeople();
            renderCategories();
            renderAds();
        });

        /* ---------- Dark Mode ---------- */
        if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
            document.documentElement.classList.add('dark');
        }
        window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', e => {
            if (e.matches) document.documentElement.classList.add('dark');
            else document.documentElement.classList.remove('dark');
        });