$(function () {
    // 1. Мобильное меню
    $('#burgerBtn').on('click', function () {
        $('#navList').slideToggle(300);
    });

    $(window).on('resize', function () {
        if ($(window).width() > 768) {
            $('#navList').removeAttr('style');
        }
    });

    // 2. Поиск по карточкам на странице
    $('.search-form').on('submit', function (e) {
        e.preventDefault();
        let query = $(this).find('input').val().toLowerCase().trim();

        $('.card').each(function () {
            let title = $(this).find('h2').text().toLowerCase();
            let text = $(this).find('p').text().toLowerCase();

            if (title.includes(query) || text.includes(query)) {
                $(this).fadeIn(300);
            } else {
                $(this).fadeOut(300);
            }
        });
    });

    // 3. Раскрытие дополнительного текста по кнопке "Читать далее"
    $('.card .btn').on('click', function (e) {
        e.preventDefault();
        let $btn = $(this);
        let $cardBody = $btn.closest('.card-body');
        let $extraText = $cardBody.find('.extra-text');

        if ($extraText.length === 0) {
            $('<p class="extra-text" style="display:none; color: #2c5e4f;">Дополнительная информация: маршрут рассчитан на 2–3 дня, оптимальное время для поездки — с мая по сентябрь. Рекомендуем заранее забронировать жилье.</p>')
                .insertBefore($btn)
                .slideDown(300);
            $btn.html('Свернуть <i class="fa-solid fa-arrow-up"></i>');
        } else {
            $extraText.slideToggle(300);
            if ($btn.text().includes('Читать')) {
                $btn.html('Свернуть <i class="fa-solid fa-arrow-up"></i>');
            } else {
                $btn.html('Читать далее <i class="fa-solid fa-arrow-right"></i>');
            }
        }
    });
});
