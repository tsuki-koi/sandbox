const translation = {
    en: {
        'nav-container' : {
            'nav-btn' : ['Demos', 'Pages', 'Projects', 'Blog', 'Blocks', 'Documentation', 'About Us', 'Our Story', 'Projects', 'Terms of Use', 'Privacy Policy']
        },
        'main-screen' : {
            h2 : 'We bring solutions to make life easier',
            p : 'We are a creative company that focuses on long term relationships with customers.',
            button : 'Read More'
        },
        'features' : {
            'h2' : ['Content Marketing', 'Social Engagement', 'Identity & Branding', 'Product Design'],
            'p' : 'Nulla vitae elit libero, a pharetra augue. Donec id elit non mi porta gravida at eget metus cras justo.',
            'button' : 'Learn More'
        },
        'reasons' : {
            'text' : {
                'p' : 'WHY CHOOSE SANDBOX?',
                'h2' : 'Here are a few reasons why our customers choose Sandbox.'
            },
            'card' : {
                'h2' : ['Collect Ideas', 'Data Analysis', 'Finalize Product'],
                'p' : 'Duis mollis commodo luctus curcus commodo tortor mauris.'}
        },
        'ideas' : {
            'h2' : 'Collect Ideas',
            'button' : 'Learn More'
        },    
        'time-money' : {
            'text' : {
                'p' : 'SAVE TIME AND MONEY',
                'h2' : 'Save your time and money by choosing our professional team.'},
            'charts' : {
                'p' : ['Customer Satisfaction', 'Increased Revenue']
            }
        },
        'reviews' : {
            'h3' : 'Financial Analyst'
        },
        'projects' : {
            'text' : {
                'p' : 'LATEST PROJECTS',
                'h2' : 'Check out some of our awesome projects with creative ideas and great design.'
            }
        }
    },

    az: {
        'nav-container' : {
            'nav-btn' : ['Demolar', 'Səhifələr', 'Layihələr', 'Bloq', 'Bloklar', 'Sənədləşdirmə', 'Haqqımızda', 'Bizim Hekayəmiz', 'Layihələr', 'İstifadə şərtləri', 'Məxfilik Siyasəti']
        },
        'main-screen' : {
            'h2' : 'Biz həyatı asanlaşdırmaq üçün yollar təqdim edirik',
            'p' : 'Biz müştərilərlə uzunmüddətli münasibətlərə diqqət yetirən kreativ şirkətik',
            'button' : 'Ətraflı oxu'
        },
        'features' : {
            'h2' : ['Məzmun marketinqi', 'Sosial İştirak', 'Kimlik və Brendləşmə', 'Məhsul Dizaynı'],
            'p' : 'Nulla vitae elit libero, pharetra augue. Heç bir şey yoxdursa, heç bir şey yoxdur.',
            'button' : 'Ətraflı məlumat '
        },
        'reasons' : {
            'text' : {
                'p' : 'NİYƏ SANDBOX SEÇİLİR?',
                'h2' : 'Müştərilərimizin Sandbox-u seçməsinin bir neçə səbəbi bunlardır.'
            },
            'card' : {
                'h2' : ['İdeyaları toplayın', 'Məlumatların təhlili', 'Məhsulu yekunlaşdırın']
            }
        },
        'ideas' : {
            'h2' : 'İdeyaları toplayın',
            'button' : 'Ətraflı'
        },   
        'time-money' : {
            'text' : {
                'p' : 'VAXTINIZA VƏ PULA QƏNAƏT EDİN',
                'h2' : 'Peşəkar komandamızı seçərək vaxtınıza və pulunuza qənaət edin.'
            },
            'charts' : {
                'p' : ['Müştəri Məmnuniyyəti', 'Artan Gəlir']
            },
        },
        'reviews' : {
            'h3' : 'Maliyyə Analitiki'
        },
        'projects' : {
            'text' : {
                'p' : 'SON LAYİHƏLƏR',
                'h2' : 'Yaradıcı ideyaları və gözəl dizaynı olan bəzi zəhmli layihələrimizə baxın.'
            }
        }
    }
}

// let language = document.getElementById('langSelect').value;

function changeLang() {
    const currentLang = document.getElementById('langSelect').value; // znacheniye select
    // dlya navbar query...all, potom foreach
    const data = translation[currentLang];

    let navButtons = document.querySelectorAll('.nav-btn a');
    //obyazatelno 'a' shtobi css rabotal
    navButtons.forEach( (btn, index) => {
        const newText = data['nav-container']['nav-btn'][index];
        // index!!!
        btn.innerText = newText; 
        // innerText!!
    });

    let mainScreen = Object.keys(data['main-screen'])
    mainScreen.forEach( (tag) => {
        document.querySelector(`.main-screen ${tag}`).innerText = data['main-screen'][tag];
    });
    // document.querySelector('.main-screen h2').innerText = dict['main-screen']['h2'];
    // document.querySelector('.main-screen p').innerText = dict['main-screen']['p'];
    // document.querySelector('.main-screen button').innerText = dict['main-screen']['button'];

    let featuresTitles = document.querySelectorAll('.features h2');
    featuresTitles.forEach( (title, index) => {
        const newText = data['features']['h2'][index];
        title.innerText = newText;
    });
    document.querySelectorAll('.features p').forEach( (item) => {
        item.innerText = data['features']['p'];
    });
    document.querySelectorAll('.features button span').forEach( (item) => {
        item.innerText = data['features']['button'];
    });

    document.querySelector('.reasons .text p').innerText = data['reasons']['text']['p'];
    document.querySelector('.reasons .text h2').innerText = data['reasons']['text']['h2'];
    document.querySelectorAll('.reasons .cards .card h2').forEach( (title, index) => {
        title.innerText = data['reasons']['card']['h2'][index];
    });
    
    document.querySelector('.ideas .text h2').innerText = data['ideas']['h2'];
    document.querySelector('.ideas button').innerText = data['ideas']['button'];    

    document.querySelector('.time-money .text p').innerText = data['time-money']['text']['p']
    document.querySelector('.time-money .text h2').innerText = data['time-money']['text']['h2']
    document.querySelectorAll('.time-money .charts p').forEach( (text, index) => {
        text.innerText = data['time-money']['charts']['p'][index];
    });

    document.querySelector('.reviews h3').innerText = data['reviews']['h3'];

    document.querySelector('.projects p').innerText = data['projects']['text']['p'];
    document.querySelector('.projects h2').innerText = data['projects']['text']['h2'];
}


// dark/light mode
document.getElementById('theme').onclick = () => {
    let webPage = document.querySelector('body');
    let sun = document.querySelector('header .fa-sun');
    let moon = document.querySelector('header .fa-moon');

    webPage.classList.toggle('dark');
    if (webPage.classList.contains('dark')) {
        moon.style.display = 'none';
        sun.style.display = 'block';
    }else{
        moon.style.display = 'block';
        sun.style.display = 'none';
    }
}