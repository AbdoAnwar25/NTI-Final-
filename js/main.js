$('.section-2').owlCarousel({
    dots:false,
    Number:4,
    loop:true,
    margin:10,
    nav:false,
    responsive:{
        0:{
            items:1
        },
        600:{
            items:3
        },
        1000:{
            items:6
        }
    }
})




var owl = $('.section-3');
owl.owlCarousel({
    dots:false,
    items:4,
    loop:true,
    margin:10,
    autoplay:true,
    autoplayTimeout:2000,
    autoplayHoverPause:true
});
$('.play').on('click',function(){
    owl.trigger('play.owl.autoplay',[1000])
})
$('.stop').on('click',function(){
    owl.trigger('stop.owl.autoplay')
})














$('.section-7').owlCarousel({
    dots:false,
    Number:4,
    loop:true,
    margin:10,
    nav:false,
    responsive:{
        0:{
            items:1
        },
        600:{
            items:3
        },
        1000:{
            items:3
        }
    }
})



var owl = $('.section-8');
owl.owlCarousel({
    items:6,
    dots:false,
    loop:true,
    margin:10,
    autoplay:true,
    autoplayTimeout:1800,
    autoplayHoverPause:true
});
$('.play').on('click',function(){
    owl.trigger('play.owl.autoplay',[1000])
})
$('.stop').on('click',function(){
    owl.trigger('stop.owl.autoplay')
})





// charts
const ctx = document.getElementById('weeklyChart').getContext('2d');

const myChart = new Chart(ctx, {
    type: 'bar',
    data: {
        labels: ['M', 'T', 'W', 'T', 'F', 'S', 'S'],
        datasets: [{
            data: [50, 40, 15, 45, 35, 48, 65],
            backgroundColor: [
                '#3b97ff', '#3b97ff', '#3b97ff', '#f9b115', '#3b97ff', '#3b97ff', '#3b97ff'
            ],
            borderRadius: 5,
            barThickness: 25
        }]
    },
    options: {
        plugins: {
            legend: { display: false }
        },
        scales: {
            y: {
                beginAtZero: true,
                border: { display: false },
                grid: { color: '#f0f0f0' },
                ticks: { stepSize: 20 }
            },
            x: {
                border: { display: false },
                grid: { display: false }
            }
        }
    }
});