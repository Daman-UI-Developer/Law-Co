
// NOTIFICATION

$(document).ready(function () {
    $('.notification-in button').click(function () {
        $('.notification-list').slideToggle('fast');
        event.stopPropagation();
    });
    $(document).click(function () {
        $('.notification-list').slideUp('fast');
        event.stopPropagation();
    });
    $('.notification-list').click(function () {
        event.stopPropagation();
    });
});

// NOTIFICATION


// BANNER-LOCATION

$(document).ready(function () {
    $('.banner-location button').click(function () {
        $('.banner-location-list').slideToggle('fast');
        event.stopPropagation();
    });
    $(document).click(function () {
        $('.banner-location-list').slideUp('fast');
        event.stopPropagation();
    });
    $('.banner-location-list').click(function () {
        event.stopPropagation();
    });
});

// BANNER-LOCATION


// COUNTER

$(document).ready(function () {

    var counters = $(".count");
    var countersQuantity = counters.length;
    var counter = [];

    for (i = 0; i < countersQuantity; i++) {
        counter[i] = parseInt(counters[i].innerHTML);
    }

    var count = function (start, value, id) {
        var localStart = start;
        setInterval(function () {
            if (localStart < value) {
                localStart++;
                counters[id].innerHTML = localStart;
            }
        }, 40);
    }

    for (j = 0; j < countersQuantity; j++) {
        count(0, counter[j], j);
    }
});


// COUNTER


// TESTIMONIALS-SLIDER

$(document).ready(function () {
    $("#testimonials-slider").owlCarousel({
        items: 4,
        loop: false,
        rewind: true,
        center: false,
        autoplay: true,
        margin: 20,
        dots: false,
        nav: false,
        autoplayTimeout: 3000,
        autoplaySpeed: 1000,
        autoplayHoverPause: true,
        responsive: {
            0: {
                items: 1,
            },
            600: {
                items: 3,
            },
            1000: {
                items: 4,
            }
        }
    });
});


// TESTIMONIALS-SLIDER

// PRESS-SLIDER

$(document).ready(function () {
    $("#press-slider").owlCarousel({
        items: 4,
        loop: true,
        center: false,
        autoplay: true,
        margin: 40,
        dots: false,
        nav: false,
        autoplayTimeout: 3000,
        autoplaySpeed: 1000,
        autoplayHoverPause: true,
        responsive: {
            0: {
                items: 1,
            },
            600: {
                items: 3,
            },
            1000: {
                items: 4,
            }
        }
    });
});


// PRESS-SLIDER


// PRACTICE-LOCATION-FILTER

$(document).ready(function () {
    $('.heading-in-practice button').click(function () {
        $(".heading-in-practice-list").not($(this).parent().find(".heading-in-practice-list").slideToggle('fast')).slideUp('fast');
        $(".heading-in-practice button").not($(this).toggleClass('active')).removeClass('active');
        event.stopPropagation();
    });
    $(document).click(function () {
        $('.heading-in-practice-list').slideUp('fast');
        $('.heading-in-practice button').removeClass('active');
        event.stopPropagation();
    });
    $('.heading-in-practice-list').click(function () {
        event.stopPropagation();
    });
});

// PRACTICE-LOCATION-FILTER


// MOBILE-NAV

$(document).ready(function () {
    $('.navbar-inner button.navbar-toggler').click(function () {
        $('.navbar-inner button.navbar-toggler span').toggleClass('cross');
    });
});

// MOBILE-NAV

// ATTORNEY-DETAILS-PAGE


$(document).ready(function () {
    $('.attorney-about-contact-buttons a').click(function () {
        $('.attorney-about-contact-buttons a').removeClass('active');
        $(this).toggleClass('active');
    });
    $('#attorney-about-button').click(function () {
        $('#attorney-contact-text').removeClass('show');
        $('#attorney-about-text').addClass('show');
    });
    $('#attorney-contact-button').click(function () {
        $('#attorney-about-text').removeClass('show');
        $('#attorney-contact-text').addClass('show');
    });
});


// ATTORNEY-DETAILS-PAGE


// PASSOWRD-HIDE-SHOW


$(function () {

    $('.eye').click(function () {
        if ($(this).hasClass('eye-close')) {
            $(this).removeClass('eye-close');
            $(this).addClass('eye-open');
            $(this).parent().parent().find('.password').attr('type', 'text');
        } else {
            $(this).removeClass('eye-open');
            $(this).addClass('eye-close');
            $(this).parent().parent().find('.password').attr('type', 'password');
        }
    });
});

// PASSOWRD-HIDE-SHOW


// VERIFICATION-CODE

$(".inputs").keyup(function () {
    if (this.value.length == this.maxLength) {
        $(this).next('.inputs').focus();
    }
    if (this.value.length == 0)
        $(this).prev('.inputs').focus();
});
$(".inputs").keyup(function () {
    if (this.value.length == 1) {
        $(this).addClass('active');
    }
});

$(".inputs").keyup(function () {
    if (this.value.length == 0) {
        $(this).removeClass('active');
    }
});


// VERIFICATION-CODE




// UPLOAD-PROFILE

$(document).ready(function () {
    var readURL = function (input) {
        if (input.files && input.files[0]) {
            var reader = new FileReader();
            reader.onload = function (e) {
                $('.user-profile-upload-image img').attr('src', e.target.result);
            }
            reader.readAsDataURL(input.files[0]);
        }
    }

    $(".user-profile-upload-btn input").on('change', function () {
        readURL(this);
    });
});


// UPLOAD-PROFILE


// PROFILE-NAV-DROPDOWN


$(document).ready(function () {
    $('.navbar-right-dropdown-btn').click(function () {
        $('.navbar-right-dropdown-list').slideToggle('fast');
        event.stopPropagation();
    });
    $(document).click(function () {
        $('.navbar-right-dropdown-list').slideUp('fast');
    });
});



// PROFILE-NAV-DROPDOWN


// ATTORNEY-LOG


$(document).ready(function () {
    $('.attorney-log-tabs ul li a').click(function () {
        $('.attorney-log-tabs ul li a').removeClass('active');
        $(this).toggleClass('active');
        event.stopPropagation();
    });

    $('#attorney-log-requests-btn').click(function () {
        $('#attorney-log-accepted').removeClass('show');
        $('#attorney-log-declined').removeClass('show');
        $('#attorney-log-requests').addClass('show');
    });
    $('#attorney-log-accepted-btn').click(function () {
        $('#attorney-log-requests').removeClass('show');
        $('#attorney-log-declined').removeClass('show');
        $('#attorney-log-accepted').addClass('show');
    });
    $('#attorney-log-declined-btn').click(function () {
        $('#attorney-log-accepted').removeClass('show');
        $('#attorney-log-requests').removeClass('show');
        $('#attorney-log-declined').addClass('show');
    });
});


// ATTORNEY-LOG


// ATTORNEY-SUBSCRIPTIONS
$(document).ready(function () {
    $('.attorney-subscription-in').click(function () {
        $('.attorney-subscription-in').removeClass('active');
        $(this).toggleClass('active');
    });
});


// ATTORNEY-SUBSCRIPTIONS