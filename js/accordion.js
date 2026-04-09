const lists = document.querySelectorAll('.feature-sub');
const btns = document.querySelectorAll('.feature__link');

btns.forEach((btnItem, index) => {
    btnItem.addEventListener('click', () => {

        const isActive = btnItem.classList.contains('feature_link_active');

        btns.forEach((btn) => btn.classList.remove('feature_link_active'));
        lists.forEach((list) => list.classList.add('hidden'));


        if (!isActive) {
            btnItem.classList.add('feature_link_active');
            lists[index].classList.remove('hidden');
        }
    });
});