


document.addEventListener('click', function(e) {
    const clickedSpan = e.target.closest('.size span');
    if (clickedSpan) {
        const container = clickedSpan.closest('.size');
        container.querySelectorAll('span').forEach(span => {
            span.classList.remove('active');
        });
        clickedSpan.classList.add('active');
    }
});

const timeSpans = document.querySelectorAll('.time span');

timeSpans.forEach(span => {
    span.addEventListener('click', function() {
        timeSpans.forEach(s => s.classList.remove('active'));
        this.classList.add('active');
    });
});

let mobileIcon = document.querySelector(".mobile");
let popupBox = document.querySelector(".popup");
let closeIcon = document.querySelector(".close");

if(mobileIcon){
    mobileIcon.addEventListener("click", ()=>{
        popupBox.classList.remove("hidden");
    });
}
if(closeIcon){
    closeIcon.addEventListener("click", ()=>{
        popupBox.classList.add("hidden");
    });
}

document.addEventListener('DOMContentLoaded', function() {
    const products = document.querySelectorAll('.prod');
    
    if (products.length === 0) {
        console.error('لا توجد منتجات في الصفحة');
        return;
    }

    products.forEach((product, index) => {
        if (!product.dataset.id) {
            product.dataset.id = index + 1;
        }

        product.addEventListener('click', function(e) {
            if (e.target.closest('.size span, .imag span')) {
                return;
            }

            const productData = {
                id: this.dataset.id,
                title: this.querySelector('.txt p')?.textContent || 'اسم المنتج',
                currentPrice: this.querySelector('.text span')?.textContent || '٠ ج.م',
                oldPrice: this.querySelector('.txt span')?.textContent || '',
                mainImage: this.querySelector('.imag img')?.src || 'images/default-product.jpg'
            };

            try {
                localStorage.setItem('currentProduct', JSON.stringify(productData));
                window.location.href = 'productDetails.html'; // تأكدي من اسم الملف الصحيح
            } catch (e) {
                console.error('خطأ في حفظ البيانات:', e);
            }
        });
    });
});

