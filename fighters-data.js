// UFC Fighters Database
const fightersData = {
    weightClasses: [
        {
            name: "Flyweight",
            limit: "125 lbs",
            fighters: [
                {
                    id: 1,
                    name: "Alexandre Pantoja",
                    nickname: "The Cannibal",
                    record: "27-5-0",
                    weightClass: "Flyweight",
                    height: "5'7\"",
                    reach: "67\"",
                    weight: "125 lbs",
                    nationality: "Brazil",
                    fightingStyle: "Brazilian Jiu-Jitsu",
                    bio: "Alexandre Pantoja is a Brazilian mixed martial artist who competes in the Flyweight division. He is known for his exceptional grappling skills and has been one of the top contenders in the division for years.",
                    image: "https://picsum.photos/seed/AP/300/300",
                    recentFights: [
                        { opponent: "Brandon Moreno", result: "win", method: "Decision", date: "2023-07-08" },
                        { opponent: "Brandon Royval", result: "win", method: "TKO", date: "2022-12-03" },
                        { opponent: "Alex Perez", result: "win", method: "Submission", date: "2021-08-21" }
                    ]
                },
                {
                    id: 2,
                    name: "Brandon Moreno",
                    nickname: "The Assassin Baby",
                    record: "21-7-2",
                    weightClass: "Flyweight",
                    height: "5'7\"",
                    reach: "70\"",
                    weight: "125 lbs",
                    nationality: "Mexico",
                    fightingStyle: "Boxing",
                    bio: "Brandon Moreno is a Mexican mixed martial artist and former UFC Flyweight Champion. He is known for his exciting fighting style and never-say-die attitude.",
                    image: "https://picsum.photos/seed/BM",
                    recentFights: [
                        { opponent: "Alexandre Pantoja", result: "loss", method: "Decision", date: "2023-07-08" },
                        { opponent: "Kai Kara-France", result: "win", method: "TKO", date: "2022-07-30" },
                        { opponent: "Deiveson Figueiredo", result: "draw", method: "Decision", date: "2022-01-22" }
                    ]
                },
                {
                    id: 3,
                    name: "Brandon Royval",
                    nickname: "Raw Dawg",
                    record: "15-7-0",
                    weightClass: "Flyweight",
                    height: "5'9\"",
                    reach: "69\"",
                    weight: "125 lbs",
                    nationality: "USA",
                    fightingStyle: "Grappling",
                    bio: "Brandon Royval is an American mixed martial artist known for his aggressive fighting style and submission skills.",
                    image: "https://picsum.photos/seed/BR",
                    recentFights: [
                        { opponent: "Matheus Nicolau", result: "win", method: "Decision", date: "2023-06-03" },
                        { opponent: "Alexandre Pantoja", result: "loss", method: "TKO", date: "2022-12-03" },
                        { opponent: "Matt Schnell", result: "win", method: "Submission", date: "2021-05-22" }
                    ]
                }
            ]
        },
        {
            name: "Bantamweight",
            limit: "135 lbs",
            fighters: [
                {
                    id: 4,
                    name: "Aljamain Sterling",
                    nickname: "Funk Master",
                    record: "23-4-0",
                    weightClass: "Bantamweight",
                    height: "5'7\"",
                    reach: "71\"",
                    weight: "135 lbs",
                    nationality: "USA",
                    fightingStyle: "Wrestling",
                    bio: "Aljamain Sterling is an American mixed martial artist and former UFC Bantamweight Champion. He is known for his exceptional wrestling and grappling skills.",
                    image: "https://picsum.photos/seed/AS",
                    recentFights: [
                        { opponent: "Sean O'Malley", result: "loss", method: "TKO", date: "2023-08-19" },
                        { opponent: "Henry Cejudo", result: "win", method: "Decision", date: "2023-05-20" },
                        { opponent: "Yan Xiaonan", result: "win", method: "Decision", date: "2023-03-04" }
                    ]
                },
                {
                    id: 5,
                    name: "Sean O'Malley",
                    nickname: "Sugar",
                    record: "17-1-0",
                    weightClass: "Bantamweight",
                    height: "5'9\"",
                    reach: "72\"",
                    weight: "135 lbs",
                    nationality: "USA",
                    fightingStyle: "Striking",
                    bio: "Sean O'Malley is an American mixed martial artist and current UFC Bantamweight Champion. He is known for his striking skills and colorful personality.",
                    image: "https://picsum.photos/seed/SO",
                    recentFights: [
                        { opponent: "Aljamain Sterling", result: "win", method: "TKO", date: "2023-08-19" },
                        { opponent: "Petr Yan", result: "win", method: "Decision", date: "2022-10-22" },
                        { opponent: "Kris Moutinho", result: "win", method: "TKO", date: "2021-07-10" }
                    ]
                },
                {
                    id: 6,
                    name: "Marlon Vera",
                    nickname: "Chito",
                    record: "21-8-1",
                    weightClass: "Bantamweight",
                    height: "5'8\"",
                    reach: "70\"",
                    weight: "135 lbs",
                    nationality: "Ecuador",
                    fightingStyle: "Striking",
                    bio: "Marlon Vera is an Ecuadorian mixed martial artist known for his knockout power and exciting fighting style.",
                    image: "https://picsum.photos/seed/MV",
                    recentFights: [
                        { opponent: "Frankie Edgar", result: "win", method: "TKO", date: "2022-11-05" },
                        { opponent: "Rob Font", result: "win", method: "Decision", date: "2022-04-30" },
                        { opponent: "Davey Grant", result: "win", method: "Decision", date: "2021-09-18" }
                    ]
                }
            ]
        },
        {
            name: "Featherweight",
            limit: "145 lbs",
            fighters: [
                {
                    id: 7,
                    name: "Alexander Volkanovski",
                    nickname: "The Great",
                    record: "26-3-0",
                    weightClass: "Featherweight",
                    height: "5'6\"",
                    reach: "71\"",
                    weight: "145 lbs",
                    nationality: "Australia",
                    fightingStyle: "Boxing",
                    bio: "Alexander Volkanovski is an Australian mixed martial artist and former UFC Featherweight Champion. He is known for his boxing skills and pressure fighting.",
                    image: "https://picsum.photos/seed/AV",
                    recentFights: [
                        { opponent: "Ilia Topuria", result: "loss", method: "KO", date: "2024-02-17" },
                        { opponent: "Yair Rodriguez", result: "win", method: "TKO", date: "2023-07-08" },
                        { opponent: "Islam Makhachev", result: "loss", method: "Decision", date: "2023-02-11" }
                    ]
                },
                {
                    id: 8,
                    name: "Ilia Topuria",
                    nickname: "El Matador",
                    record: "15-0-0",
                    weightClass: "Featherweight",
                    height: "5'9\"",
                    reach: "69\"",
                    weight: "145 lbs",
                    nationality: "Spain/Georgia",
                    fightingStyle: "Striking",
                    bio: "Ilia Topuria is a Spanish-Georgian mixed martial artist and current UFC Featherweight Champion. He is known for his undefeated record and knockout power.",
                    image: "https://picsum.photos/seed/IT",
                    recentFights: [
                        { opponent: "Alexander Volkanovski", result: "win", method: "KO", date: "2024-02-17" },
                        { opponent: "Josh Emmett", result: "win", method: "Decision", date: "2023-06-24" },
                        { opponent: "Bryce Mitchell", result: "win", method: "Submission", date: "2022-12-10" }
                    ]
                },
                {
                    id: 9,
                    name: "Yair Rodriguez",
                    nickname: "El Pantera",
                    record: "16-4-0",
                    weightClass: "Featherweight",
                    height: "5'9\"",
                    reach: "71\"",
                    weight: "145 lbs",
                    nationality: "Mexico",
                    fightingStyle: "Striking",
                    bio: "Yair Rodriguez is a Mexican mixed martial artist known for his spectacular striking and creative fighting style.",
                    image: "https://picsum.photos/seed/YR",
                    recentFights: [
                        { opponent: "Brian Ortega", result: "win", method: "TKO", date: "2023-07-08" },
                        { opponent: "Alexander Volkanovski", result: "loss", method: "TKO", date: "2023-07-08" },
                        { opponent: "Max Holloway", result: "win", method: "Decision", date: "2022-11-05" }
                    ]
                }
            ]
        },
        {
            name: "Lightweight",
            limit: "155 lbs",
            fighters: [
                {
                    id: 10,
                    name: "Islam Makhachev",
                    nickname: "The Eagle",
                    record: "25-1-0",
                    weightClass: "Lightweight",
                    height: "5'10\"",
                    reach: "70\"",
                    weight: "155 lbs",
                    nationality: "Russia",
                    fightingStyle: "Sambo",
                    bio: "Islam Makhachev is a Russian mixed martial artist and current UFC Lightweight Champion. He is known for his dominant grappling and well-rounded skills.",
                    image: "https://picsum.photos/seed/IM",
                    recentFights: [
                        { opponent: "Alexander Volkanovski", result: "win", method: "Decision", date: "2023-02-11" },
                        { opponent: "Charles Oliveira", result: "win", method: "Submission", date: "2022-10-22" },
                        { opponent: "Dan Hooker", result: "win", method: "Submission", date: "2021-10-30" }
                    ]
                },
                {
                    id: 11,
                    name: "Charles Oliveira",
                    nickname: "Do Bronx",
                    record: "34-9-0",
                    weightClass: "Lightweight",
                    height: "5'10\"",
                    reach: "74\"",
                    weight: "155 lbs",
                    nationality: "Brazil",
                    fightingStyle: "Brazilian Jiu-Jitsu",
                    bio: "Charles Oliveira is a Brazilian mixed martial artist and former UFC Lightweight Champion. He holds the record for most submission wins in UFC history.",
                    image: "https://picsum.photos/seed/CO",
                    recentFights: [
                        { opponent: "Beneil Dariush", result: "win", method: "KO", date: "2023-06-10" },
                        { opponent: "Islam Makhachev", result: "loss", method: "Submission", date: "2022-10-22" },
                        { opponent: "Dustin Poirier", result: "win", method: "Submission", date: "2021-12-11" }
                    ]
                },
                {
                    id: 12,
                    name: "Dustin Poirier",
                    nickname: "The Diamond",
                    record: "29-8-0",
                    weightClass: "Lightweight",
                    height: "5'9\"",
                    reach: "72\"",
                    weight: "155 lbs",
                    nationality: "USA",
                    fightingStyle: "Boxing",
                    bio: "Dustin Poirier is an American mixed martial artist known for his boxing skills and exciting fights.",
                    image: "https://picsum.photos/seed/DP",
                    recentFights: [
                        { opponent: "Benoit Saint Denis", result: "win", method: "TKO", date: "2024-03-16" },
                        { opponent: "Justin Gaethje", result: "loss", method: "KO", date: "2022-07-09" },
                        { opponent: "Conor McGregor", result: "win", method: "TKO", date: "2021-07-10" }
                    ]
                },
                {
                    id: 13,
                    name: "Khabib Nurmagomedov",
                    nickname: "The Eagle",
                    record: "29-0-0",
                    weightClass: "Lightweight",
                    height: "5'10\"",
                    reach: "70\"",
                    weight: "155 lbs",
                    nationality: "Russia",
                    fightingStyle: "Sambo",
                    bio: "Khabib Nurmagomedov is a Russian former professional mixed martial artist. He is widely regarded as one of the greatest MMA fighters of all time, having retired with an undefeated record of 29 wins and 0 losses. He was the former UFC Lightweight Champion.",
                    image: "https://picsum.photos/seed/KN/300/300",
                    recentFights: [
                        { opponent: "Justin Gaethje", result: "win", method: "Submission", date: "2020-10-24" },
                        { opponent: "Dustin Poirier", result: "win", method: "Submission", date: "2019-09-07" },
                        { opponent: "Conor McGregor", result: "win", method: "Submission", date: "2018-10-06" }
                    ]
                }
            ]
        },
        {
            name: "Welterweight",
            limit: "170 lbs",
            fighters: [
                {
                    id: 14,
                    name: "Leon Edwards",
                    nickname: "Rocky",
                    record: "22-4-0",
                    weightClass: "Welterweight",
                    height: "5'11\"",
                    reach: "74\"",
                    weight: "170 lbs",
                    nationality: "UK",
                    fightingStyle: "Striking",
                    bio: "Leon Edwards is a British mixed martial artist and current UFC Welterweight Champion. He is known for his well-rounded skills and head kick knockout of Kamaru Usman.",
                    image: "https://picsum.photos/seed/LE",
                    recentFights: [
                        { opponent: "Colby Covington", result: "win", method: "Decision", date: "2023-12-16" },
                        { opponent: "Kamaru Usman", result: "win", method: "Decision", date: "2023-03-18" },
                        { opponent: "Kamaru Usman", result: "win", method: "KO", date: "2022-08-20" }
                    ]
                },
                {
                    id: 15,
                    name: "Colby Covington",
                    nickname: "Chaos",
                    record: "17-4-0",
                    weightClass: "Welterweight",
                    height: "5'11\"",
                    reach: "72\"",
                    weight: "170 lbs",
                    nationality: "USA",
                    fightingStyle: "Wrestling",
                    bio: "Colby Covington is an American mixed martial artist known for his wrestling skills and controversial personality.",
                    image: "https://picsum.photos/seed/CC",
                    recentFights: [
                        { opponent: "Leon Edwards", result: "loss", method: "Decision", date: "2023-12-16" },
                        { opponent: "Jorge Masvidal", result: "win", method: "Decision", date: "2023-03-05" },
                        { opponent: "Jorge Masvidal", result: "win", method: "TKO", date: "2022-11-05" }
                    ]
                },
                {
                    id: 16,
                    name: "Belal Muhammad",
                    nickname: "Remember the Name",
                    record: "23-3-0",
                    weightClass: "Welterweight",
                    height: "5'11\"",
                    reach: "73\"",
                    weight: "170 lbs",
                    nationality: "USA",
                    fightingStyle: "Wrestling",
                    bio: "Belal Muhammad is an American mixed martial artist known for his wrestling and pressure fighting style.",
                    image: "https://picsum.photos/seed/BM",
                    recentFights: [
                        { opponent: "Sean Brady", result: "win", method: "TKO", date: "2024-03-30" },
                        { opponent: "Shavkat Rakhmonov", result: "win", method: "Decision", date: "2023-03-25" },
                        { opponent: "Vicente Luque", result: "win", method: "Decision", date: "2022-04-16" }
                    ]
                }
            ]
        },
        {
            name: "Middleweight",
            limit: "185 lbs",
            fighters: [
                {
                    id: 17,
                    name: "Israel Adesanya",
                    nickname: "The Last Stylebender",
                    record: "24-3-0",
                    weightClass: "Middleweight",
                    height: "6'4\"",
                    reach: "80\"",
                    weight: "185 lbs",
                    nationality: "New Zealand",
                    fightingStyle: "Striking",
                    bio: "Israel Adesanya is a New Zealand mixed martial artist and former UFC Middleweight Champion. He is known for his striking skills and unique fighting style.",
                    image: "https://picsum.photos/seed/IA",
                    recentFights: [
                        { opponent: "Marvin Vettori", result: "win", method: "Decision", date: "2023-09-10" },
                        { opponent: "Alex Pereira", result: "loss", method: "KO", date: "2023-04-08" },
                        { opponent: "Alex Pereira", result: "win", method: "Decision", date: "2022-11-12" }
                    ]
                },
                {
                    id: 18,
                    name: "Alex Pereira",
                    nickname: "Poatan",
                    record: "9-2-0",
                    weightClass: "Middleweight",
                    height: "6'7\"",
                    reach: "75\"",
                    weight: "185 lbs",
                    nationality: "Brazil",
                    fightingStyle: "Striking",
                    bio: "Alex Pereira is a Brazilian mixed martial artist and former UFC Middleweight Champion. He is known for his devastating knockout power.",
                    image: "https://picsum.photos/seed/AP/300/300",
                    recentFights: [
                        { opponent: "Jiri Prochazka", result: "win", method: "KO", date: "2023-11-11" },
                        { opponent: "Israel Adesanya", result: "win", method: "KO", date: "2023-04-08" },
                        { opponent: "Israel Adesanya", result: "loss", method: "Decision", date: "2022-11-12" }
                    ]
                },
                {
                    id: 19,
                    name: "Robert Whittaker",
                    nickname: "The Reaper",
                    record: "25-7-0",
                    weightClass: "Middleweight",
                    height: "6'0\"",
                    reach: "75\"",
                    weight: "185 lbs",
                    nationality: "Australia",
                    fightingStyle: "Striking",
                    bio: "Robert Whittaker is an Australian mixed martial artist and former UFC Middleweight Champion. He is known for his well-rounded skills and toughness.",
                    image: "https://picsum.photos/seed/RW",
                    recentFights: [
                        { opponent: "Paulo Costa", result: "win", method: "Decision", date: "2023-02-12" },
                        { opponent: "Marvin Vettori", result: "win", method: "Decision", date: "2022-09-03" },
                        { opponent: "Israel Adesanya", result: "loss", method: "Decision", date: "2022-02-12" }
                    ]
                }
            ]
        },
        {
            name: "Light Heavyweight",
            limit: "205 lbs",
            fighters: [
                {
                    id: 20,
                    name: "Alex Pereira",
                    nickname: "Poatan",
                    record: "11-2-0",
                    weightClass: "Light Heavyweight",
                    height: "6'7\"",
                    reach: "75\"",
                    weight: "205 lbs",
                    nationality: "Brazil",
                    fightingStyle: "Striking",
                    bio: "Alex Pereira is a Brazilian mixed martial artist and current UFC Light Heavyweight Champion. He is known for his devastating knockout power.",
                    image: "https://picsum.photos/seed/AP/300/300",
                    recentFights: [
                        { opponent: "Jiri Prochazka", result: "win", method: "KO", date: "2024-06-29" },
                        { opponent: "Jamahal Hill", result: "win", method: "TKO", date: "2023-10-21" },
                        { opponent: "Jiri Prochazka", result: "win", method: "KO", date: "2023-11-11" }
                    ]
                },
                {
                    id: 21,
                    name: "Jiri Prochazka",
                    nickname: "Denisa",
                    record: "29-4-1",
                    weightClass: "Light Heavyweight",
                    height: "6'3\"",
                    reach: "80\"",
                    weight: "205 lbs",
                    nationality: "Czech Republic",
                    fightingStyle: "Striking",
                    bio: "Jiri Prochazka is a Czech mixed martial artist and former UFC Light Heavyweight Champion. He is known for his unorthodox striking style.",
                    image: "https://picsum.photos/seed/JP",
                    recentFights: [
                        { opponent: "Alex Pereira", result: "loss", method: "KO", date: "2024-06-29" },
                        { opponent: "Alex Pereira", result: "loss", method: "KO", date: "2023-11-11" },
                        { opponent: "Glover Teixeira", result: "win", method: "Submission", date: "2022-06-11" }
                    ]
                },
                {
                    id: 22,
                    name: "Jamahal Hill",
                    nickname: "Sweet Dreams",
                    record: "12-1-0",
                    weightClass: "Light Heavyweight",
                    height: "6'4\"",
                    reach: "79\"",
                    weight: "205 lbs",
                    nationality: "USA",
                    fightingStyle: "Striking",
                    bio: "Jamahal Hill is an American mixed martial artist and former UFC Light Heavyweight Champion. He is known for his striking skills.",
                    image: "https://picsum.photos/seed/JH",
                    recentFights: [
                        { opponent: "Alex Pereira", result: "loss", method: "TKO", date: "2023-10-21" },
                        { opponent: "Glover Teixeira", result: "win", method: "Decision", date: "2023-01-21" },
                        { opponent: "Johnny Walker", result: "win", method: "Decision", date: "2022-10-01" }
                    ]
                }
            ]
        },
        {
            name: "Heavyweight",
            limit: "265 lbs",
            fighters: [
                {
                    id: 23,
                    name: "Jon Jones",
                    nickname: "Bones",
                    record: "27-1-0",
                    weightClass: "Heavyweight",
                    height: "6'4\"",
                    reach: "84\"",
                    weight: "248 lbs",
                    nationality: "USA",
                    fightingStyle: "Striking",
                    bio: "Jon Jones is an American mixed martial artist and current UFC Heavyweight Champion. He is widely considered one of the greatest MMA fighters of all time.",
                    image: "https://picsum.photos/seed/JJ",
                    recentFights: [
                        { opponent: "Stipe Miocic", result: "win", method: "KO", date: "2023-07-08" },
                        { opponent: "Ciryl Gane", result: "win", method: "Submission", date: "2022-03-04" },
                        { opponent: "Dominick Reyes", result: "win", method: "KO", date: "2020-02-08" }
                    ]
                },
                {
                    id: 24,
                    name: "Stipe Miocic",
                    nickname: "Silny",
                    record: "20-4-0",
                    weightClass: "Heavyweight",
                    height: "6'4\"",
                    reach: "80\"",
                    weight: "242 lbs",
                    nationality: "USA",
                    fightingStyle: "Striking",
                    bio: "Stipe Miocic is an American mixed martial artist and former UFC Heavyweight Champion. He is considered one of the greatest heavyweights of all time.",
                    image: "https://picsum.photos/seed/SM",
                    recentFights: [
                        { opponent: "Jon Jones", result: "loss", method: "KO", date: "2023-07-08" },
                        { opponent: "Francis Ngannou", result: "win", method: "Decision", date: "2021-03-27" },
                        { opponent: "Francis Ngannou", result: "loss", method: "KO", date: "2019-08-17" }
                    ]
                },
                {
                    id: 25,
                    name: "Francis Ngannou",
                    nickname: "The Predator",
                    record: "17-3-0",
                    weightClass: "Heavyweight",
                    height: "6'4\"",
                    reach: "83\"",
                    weight: "263 lbs",
                    nationality: "Cameroon",
                    fightingStyle: "Striking",
                    bio: "Francis Ngannou is a Cameroonian mixed martial artist and former UFC Heavyweight Champion. He is known for his devastating knockout power.",
                    image: "https://picsum.photos/seed/FN",
                    recentFights: [
                        { opponent: "Fury", result: "loss", method: "Decision", date: "2023-10-28" },
                        { opponent: "Stipe Miocic", result: "loss", method: "Decision", date: "2021-03-27" },
                        { opponent: "Jairzinho Rozenstruik", result: "win", method: "KO", date: "2020-02-22" }
                    ]
                }
            ]
        },
        {
            name: "Women's Strawweight",
            limit: "115 lbs",
            fighters: [
                {
                    id: 26,
                    name: "Zhang Weili",
                    nickname: "Magnum",
                    record: "24-3-0",
                    weightClass: "Women's Strawweight",
                    height: "5'4\"",
                    reach: "63\"",
                    weight: "115 lbs",
                    nationality: "China",
                    fightingStyle: "Striking",
                    bio: "Zhang Weili is a Chinese mixed martial artist and former UFC Women's Strawweight Champion. She is known for her well-rounded skills.",
                    image: "https://picsum.photos/seed/ZW",
                    recentFights: [
                        { opponent: "Yan Xiaonan", result: "win", method: "Submission", date: "2024-04-13" },
                        { opponent: "Amanda Lemos", result: "win", method: "Decision", date: "2023-08-19" },
                        { opponent: "Carla Esparza", result: "win", method: "Submission", date: "2022-11-12" }
                    ]
                },
                {
                    id: 27,
                    name: "Rose Namajunas",
                    nickname: "Thug Rose",
                    record: "12-5-0",
                    weightClass: "Women's Strawweight",
                    height: "5'5\"",
                    reach: "65\"",
                    weight: "115 lbs",
                    nationality: "USA",
                    fightingStyle: "Striking",
                    bio: "Rose Namajunas is an American mixed martial artist and former UFC Women's Strawweight Champion. She is known for her striking skills and toughness.",
                    image: "https://picsum.photos/seed/RN",
                    recentFights: [
                        { opponent: "Amanda Ribas", result: "win", method: "Decision", date: "2024-01-13" },
                        { opponent: "Manon Fiorot", result: "loss", method: "Decision", date: "2023-09-02" },
                        { opponent: "Zhang Weili", result: "loss", method: "Decision", date: "2022-06-11" }
                    ]
                },
                {
                    id: 28,
                    name: "Yan Xiaonan",
                    nickname: "Fury",
                    record: "17-4-0",
                    weightClass: "Women's Strawweight",
                    height: "5'5\"",
                    reach: "65\"",
                    weight: "115 lbs",
                    nationality: "China",
                    fightingStyle: "Striking",
                    bio: "Yan Xiaonan is a Chinese mixed martial artist known for her striking skills and aggressive fighting style.",
                    image: "https://picsum.photos/seed/YX",
                    recentFights: [
                        { opponent: "Zhang Weili", result: "loss", method: "Submission", date: "2024-04-13" },
                        { opponent: "Jessica Andrade", result: "win", method: "Decision", date: "2023-12-09" },
                        { opponent: "Karolina Kowalkiewicz", result: "win", method: "Decision", date: "2023-06-03" }
                    ]
                }
            ]
        },
        {
            name: "Women's Flyweight",
            limit: "125 lbs",
            fighters: [
                {
                    id: 29,
                    name: "Valentina Shevchenko",
                    nickname: "Bullet",
                    record: "23-8-0",
                    weightClass: "Women's Flyweight",
                    height: "5'5\"",
                    reach: "66\"",
                    weight: "125 lbs",
                    nationality: "Kyrgyzstan",
                    fightingStyle: "Striking",
                    bio: "Valentina Shevchenko is a Kyrgyzstani mixed martial artist and former UFC Women's Flyweight Champion. She is widely considered one of the greatest female fighters.",
                    image: "https://picsum.photos/seed/VS",
                    recentFights: [
                        { opponent: "Alexa Grasso", result: "draw", method: "Decision", date: "2023-09-16" },
                        { opponent: "Taila Santos", result: "win", method: "Decision", date: "2022-06-25" },
                        { opponent: "Lauren Murphy", result: "win", method: "TKO", date: "2022-02-26" }
                    ]
                },
                {
                    id: 30,
                    name: "Alexa Grasso",
                    nickname: "La Pantera",
                    record: "16-3-0",
                    weightClass: "Women's Flyweight",
                    height: "5'5\"",
                    reach: "65\"",
                    weight: "125 lbs",
                    nationality: "Mexico",
                    fightingStyle: "Striking",
                    bio: "Alexa Grasso is a Mexican mixed martial artist and current UFC Women's Flyweight Champion. She is known for her striking skills.",
                    image: "https://picsum.photos/seed/AG",
                    recentFights: [
                        { opponent: "Valentina Shevchenko", result: "draw", method: "Decision", date: "2023-09-16" },
                        { opponent: "Valentina Shevchenko", result: "win", method: "Submission", date: "2023-03-04" },
                        { opponent: "Viviane Araujo", result: "win", method: "Decision", date: "2022-10-15" }
                    ]
                },
                {
                    id: 31,
                    name: "Julianna Pena",
                    nickname: "The Venezuelan Vixen",
                    record: "11-5-0",
                    weightClass: "Women's Flyweight",
                    height: "5'7\"",
                    reach: "68\"",
                    weight: "125 lbs",
                    nationality: "Venezuela",
                    fightingStyle: "Grappling",
                    bio: "Julianna Pena is a Venezuelan mixed martial artist and former UFC Women's Bantamweight Champion. She is known for her grappling skills.",
                    image: "https://picsum.photos/seed/JP",
                    recentFights: [
                        { opponent: "Reneau", result: "loss", method: "Decision", date: "2023-10-14" },
                        { opponent: "Amanda Nunes", result: "loss", method: "Decision", date: "2022-07-30" },
                        { opponent: "Amanda Nunes", result: "win", method: "Submission", date: "2021-12-11" }
                    ]
                }
            ]
        },
        {
            name: "Women's Bantamweight",
            limit: "135 lbs",
            fighters: [
                {
                    id: 32,
                    name: "Amanda Nunes",
                    nickname: "The Lioness",
                    record: "21-5-0",
                    weightClass: "Women's Bantamweight",
                    height: "5'8\"",
                    reach: "69\"",
                    weight: "135 lbs",
                    nationality: "Brazil",
                    fightingStyle: "Striking",
                    bio: "Amanda Nunes is a Brazilian mixed martial artist and former UFC Women's Bantamweight Champion. She is widely considered the greatest female fighter of all time.",
                    image: "https://picsum.photos/seed/AN",
                    recentFights: [
                        { opponent: "Irene Aldana", result: "win", method: "Decision", date: "2023-06-10" },
                        { opponent: "Julianna Pena", result: "win", method: "Decision", date: "2022-07-30" },
                        { opponent: "Julianna Pena", result: "loss", method: "Submission", date: "2021-12-11" }
                    ]
                },
                {
                    id: 33,
                    name: "Raquel Pennington",
                    nickname: "Rocky",
                    record: "15-8-0",
                    weightClass: "Women's Bantamweight",
                    height: "5'7\"",
                    reach: "68\"",
                    weight: "135 lbs",
                    nationality: "USA",
                    fightingStyle: "Striking",
                    bio: "Raquel Pennington is an American mixed martial artist known for her toughness and well-rounded skills.",
                    image: "https://picsum.photos/seed/RP",
                    recentFights: [
                        { opponent: "Mayra Bueno Silva", result: "win", method: "Decision", date: "2024-01-20" },
                        { opponent: "Ketlen Vieira", result: "win", method: "Decision", date: "2023-01-21" },
                        { opponent: "Sasha Allen", result: "loss", method: "Decision", date: "2022-05-21" }
                    ]
                },
                {
                    id: 34,
                    name: "Mayra Bueno Silva",
                    nickname: "Sheetara",
                    record: "10-3-0",
                    weightClass: "Women's Bantamweight",
                    height: "5'8\"",
                    reach: "68\"",
                    weight: "135 lbs",
                    nationality: "Brazil",
                    fightingStyle: "Grappling",
                    bio: "Mayra Bueno Silva is a Brazilian mixed martial artist known for her grappling skills and submission game.",
                    image: "https://picsum.photos/seed/MB",
                    recentFights: [
                        { opponent: "Raquel Pennington", result: "loss", method: "Decision", date: "2024-01-20" },
                        { opponent: "Holly Holm", result: "win", method: "Submission", date: "2023-07-15" },
                        { opponent: "Lina Lanzberg", result: "win", method: "Submission", date: "2022-11-05" }
                    ]
                }
            ]
        },
        {
            name: "Women's Featherweight",
            limit: "145 lbs",
            fighters: [
                {
                    id: 35,
                    name: "Ariane Lipski",
                    nickname: "The Vampire Princess",
                    record: "15-8-0",
                    weightClass: "Women's Featherweight",
                    height: "5'6\"",
                    reach: "68\"",
                    weight: "145 lbs",
                    nationality: "Brazil",
                    fightingStyle: "Striking",
                    bio: "Ariane Lipski is a Brazilian mixed martial artist known for her striking skills and aggressive fighting style.",
                    image: "https://picsum.photos/seed/AL",
                    recentFights: [
                        { opponent: "Molly McCann", result: "win", method: "Decision", date: "2023-07-22" },
                        { opponent: "Jasmine Jasudavicius", result: "loss", method: "Decision", date: "2023-02-18" },
                        { opponent: "Priscila Cachoeira", result: "win", method: "Submission", date: "2022-10-15" }
                    ]
                },
                {
                    id: 36,
                    name: "Felicia Spencer",
                    nickname: "Feelnuts",
                    record: "9-2-0",
                    weightClass: "Women's Featherweight",
                    height: "5'7\"",
                    reach: "68\"",
                    weight: "145 lbs",
                    nationality: "Canada",
                    fightingStyle: "Grappling",
                    bio: "Felicia Spencer is a Canadian mixed martial artist known for her grappling skills and toughness.",
                    image: "https://picsum.photos/seed/FS",
                    recentFights: [
                        { opponent: "Norma Dumont", result: "loss", method: "Decision", date: "2022-07-16" },
                        { opponent: "Danyelle Wolf", result: "win", method: "Decision", date: "2021-12-18" },
                        { opponent: "Megan Anderson", result: "win", method: "Submission", date: "2021-05-22" }
                    ]
                },
                {
                    id: 37,
                    name: "Norma Dumont",
                    nickname: "The Immortal",
                    record: "10-2-0",
                    weightClass: "Women's Featherweight",
                    height: "5'7\"",
                    reach: "68\"",
                    weight: "145 lbs",
                    nationality: "Brazil",
                    fightingStyle: "Striking",
                    bio: "Norma Dumont is a Brazilian mixed martial artist known for her striking skills and well-rounded game.",
                    image: "https://picsum.photos/seed/ND",
                    recentFights: [
                        { opponent: "Felicia Spencer", result: "win", method: "Decision", date: "2022-07-16" },
                        { opponent: "Yana Santos", result: "win", method: "Decision", date: "2022-05-21" },
                        { opponent: "Megan Anderson", result: "loss", method: "Decision", date: "2021-10-16" }
                    ]
                }
            ]
        }
    ]
};

// Helper function to get all fighters
function getAllFighters() {
    const allFighters = [];
    fightersData.weightClasses.forEach(weightClass => {
        weightClass.fighters.forEach(fighter => {
            allFighters.push(fighter);
        });
    });
    return allFighters;
}

// Helper function to get fighter by ID
function getFighterById(id) {
    const allFighters = getAllFighters();
    return allFighters.find(fighter => fighter.id === id);
}

// Helper function to get fighters by weight class
function getFightersByWeightClass(weightClassName) {
    const weightClass = fightersData.weightClasses.find(wc => wc.name === weightClassName);
    return weightClass ? weightClass.fighters : [];
}

// Helper function for search
function searchFighters(query) {
    const allFighters = getAllFighters();
    return allFighters.filter(fighter => 
        fighter.name.toLowerCase().includes(query.toLowerCase()) ||
        fighter.nickname.toLowerCase().includes(query.toLowerCase()) ||
        fighter.weightClass.toLowerCase().includes(query.toLowerCase()) ||
        fighter.nationality.toLowerCase().includes(query.toLowerCase())
    );
}
