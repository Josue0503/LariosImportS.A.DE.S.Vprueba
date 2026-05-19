const gruasPatio = {
    ALABAMA: [
        { ciudad: "AL - Birmingham", precio: 500 },
        { ciudad: "AL - Birmingham North", precio: 525 },
        { ciudad: "AL - Dothan", precio: 475 },
        { ciudad: "AL - Huntsville", precio: 500 },
        { ciudad: "AL - Mobile", precio: 475 },
        { ciudad: "AL - Mobile South", precio: 500 },
        { ciudad: "AL - Montgomery", precio: 470 },
        { ciudad: "AL - Tanner", precio: 500 }
    ],
    GEORGIA: [
        { ciudad: "GA - Atlanta", precio: 365 },
        { ciudad: "GA - Atlanta East", precio: 365 },
        { ciudad: "GA - Atlanta North", precio: 375 },
        { ciudad: "GA - Atlanta North-Jefferson", precio: 400 },
        { ciudad: "GA - Atlanta South", precio: 360 },
        { ciudad: "GA - Atlanta West", precio: 370 },
        { ciudad: "GA - Augusta", precio: 400 },
        { ciudad: "GA - Cartersville", precio: 375 },
        { ciudad: "GA - Fairburn", precio: 385 },
        { ciudad: "GA - Loganville", precio: 365 },
        { ciudad: "GA - Macon", precio: 365 },
        { ciudad: "GA - Savannah", precio: 335 },
        { ciudad: "GA - Tifton", precio: 360 }
    ],
    FLORIDA: [
        { ciudad: "FL - Arcadia", precio: 225 },
        { ciudad: "FL - Clearwater", precio: 225 },
        { ciudad: "FL - Clewiston", precio: 175 },
        { ciudad: "FL - Fort Myers", precio: 220 },
        { ciudad: "FL - Fort Pierce", precio: 175 },
        { ciudad: "FL - Jacksonville", precio: 250 },
        { ciudad: "FL - Jacksonville North", precio: 250 },
        { ciudad: "FL - Miami", precio: 100 },
        { ciudad: "FL - Miami North", precio: 100 },
        { ciudad: "FL - Miami South", precio: 100 },
        { ciudad: "FL - Miami Southwest Ranch", precio: 90 },
        { ciudad: "FL - Mulberry", precio: 230 },
        { ciudad: "FL - Ocala", precio: 240 },
        { ciudad: "FL - Okeechobee", precio: 225 },
        { ciudad: "FL - Orlando", precio: 220 },
        { ciudad: "FL - Orlando North", precio: 220 },
        { ciudad: "FL - Orlando South", precio: 220 },
        { ciudad: "FL - Pensacola", precio: 375 },
        { ciudad: "FL - Punta Gorda", precio: 225 },
        { ciudad: "FL - Tallahassee", precio: 350 },
        { ciudad: "FL - Tampa", precio: 235 },
        { ciudad: "FL - Tampa North", precio: 230 },
        { ciudad: "FL - Tampa South", precio: 225 },
        { ciudad: "FL - West Palm Beach", precio: 125 },
        { ciudad: "FL - West Palm Beach Jupiter", precio: 145 }
    ],
    NORTH_CAROLINA: [
        { ciudad: "NC - Asheville", precio: 550 },
        { ciudad: "NC - Charlotte", precio: 450 },
        { ciudad: "NC - China Grove", precio: 450 },
        { ciudad: "NC - Concord", precio: 450 },
        { ciudad: "NC - Gastonia", precio: 435 },
        { ciudad: "NC - Greensboro", precio: 450 },
        { ciudad: "NC - High Point", precio: 475 },
        { ciudad: "NC - Knightdale", precio: 425 },
        { ciudad: "NC - Lumberton", precio: 425 },
        { ciudad: "NC - Mebane", precio: 450 },
        { ciudad: "NC - Mebane Sublot", precio: 435 },
        { ciudad: "NC - Mocksville", precio: 435 },
        { ciudad: "NC - Raleigh", precio: 435 },
        { ciudad: "NC - Raleigh North", precio: 425 },
        { ciudad: "NC - Wilmington", precio: 550 }
    ],
    SOUTH_CAROLINA: [
        { ciudad: "SC - Charleston", precio: 350 },
        { ciudad: "SC - Columbia", precio: 350 },
        { ciudad: "SC - Greenville", precio: 385 },
        { ciudad: "SC - Lexington", precio: 350 },
        { ciudad: "SC - North Charleston", precio: 350 },
        { ciudad: "SC - Spartanburg", precio: 375 }
    ],
    TENNESSEE: [
        { ciudad: "TN - Chattanooga", precio: 575 },
        { ciudad: "TN - Knoxville", precio: 560 },
        { ciudad: "TN - Memphis", precio: 550 },
        { ciudad: "TN - Nashville", precio: 550 }
    ],
    MISSISSIPPI: [
        { ciudad: "MS - Grenada", precio: 515 },
        { ciudad: "MS - Gulf Coast", precio: 515 },
        { ciudad: "MS - Jackson", precio: 500 }
    ],
    DELAWARE: [
        { ciudad: "DE - New Castle", precio: 85 },
        { ciudad: "DE - Seaford", precio: 200 }
    ],
    NEW_JERSEY: [
        { ciudad: "NJ - Avenel", precio: 170 },
        { ciudad: "NJ - Central New Jersey", precio: 170 },
        { ciudad: "NJ - Glassboro East", precio: 135 },
        { ciudad: "NJ - Glassboro West", precio: 135 },
        { ciudad: "NJ - Manalapan", precio: 180 },
        { ciudad: "NJ - Port Murray", precio: 275 },
        { ciudad: "NJ - Sayreville", precio: 250 },
        { ciudad: "NJ - Somerville", precio: 165 },
        { ciudad: "NJ - Southern New Jersey", precio: 130 },
        { ciudad: "NJ - Trenton", precio: 225 },
        { ciudad: "NJ - Windsor", precio: 160 }
    ],
    NEW_YORK: [
        { ciudad: "NY - Albany", precio: 320 },
        { ciudad: "NY - Albany Sublot", precio: 400 },
        { ciudad: "NY - Buffalo", precio: 575 },
        { ciudad: "NY - Buffalo Alden Sublot", precio: 850 },
        { ciudad: "NY - Long Island", precio: 290 },
        { ciudad: "NY - Medford", precio: 295 },
        { ciudad: "NY - Staten Island", precio: 350 },
        { ciudad: "NY - Newburgh", precio: 255 },
        { ciudad: "NY - Rock Tavern", precio: 255 },
        { ciudad: "NY - Monticello", precio: 340 },
        { ciudad: "NY - Rochester", precio: 410 },
        { ciudad: "NY - Syracuse", precio: 360 }
    ],
    PENNSYLVANIA: [
        { ciudad: "PA - Altoona", precio: 345 },
        { ciudad: "PA - Bridgeport", precio: 125 },
        { ciudad: "PA - Chambersburg", precio: 230 },
        { ciudad: "PA - Erie", precio: 520 },
        { ciudad: "PA - Harrisburg", precio: 190 },
        { ciudad: "PA - Philadelphia", precio: 135 },
        { ciudad: "PA - Philadelphia East", precio: 170 },
        { ciudad: "PA - Pittsburgh", precio: 370 },
        { ciudad: "PA - Pittsburgh West", precio: 390 },
        { ciudad: "PA - Pittsburgh North", precio: 365 },
        { ciudad: "PA - Pittsburgh South", precio: 365 },
        { ciudad: "PA - Scranton", precio: 205 },
        { ciudad: "PA - Coopersburg", precio: 215 },
        { ciudad: "PA - York Haven", precio: 180 },
        { ciudad: "PA - York Springs", precio: 190 }
    ],
    MARYLAND: [
        { ciudad: "MD - Baltimore", precio: 210 },
        { ciudad: "MD - Finksburg", precio: 205 },
        { ciudad: "MD - White Marsh", precio: 260 },
        { ciudad: "MD - Patapsco", precio: 260 },
        { ciudad: "MD - Dundalk", precio: 220 },
        { ciudad: "MD - Elkton", precio: 185 },
        { ciudad: "MD - Laurel", precio: 255 },
        { ciudad: "MD - Metro DC", precio: 205 },
        { ciudad: "MD - Seaford Sublot", precio: 325 },
        { ciudad: "MD - Washington DC", precio: 210 },
        { ciudad: "MD - Washington DC Sublot", precio: 300 }
    ],
    VIRGINIA: [
        { ciudad: "VA - Culpeper", precio: 295 },
        { ciudad: "VA - Danville", precio: 465 },
        { ciudad: "VA - Fredericksburg", precio: 315 },
        { ciudad: "VA - Hampton", precio: 385 },
        { ciudad: "VA - Pulaski", precio: 520 },
        { ciudad: "VA - Richmond", precio: 290 },
        { ciudad: "VA - Richmond East", precio: 340 },
        { ciudad: "VA - Roanoke", precio: 515 },
        { ciudad: "VA - Suffolk", precio: 465 },
        { ciudad: "VA - Tidewater", precio: 365 }
    ],
    OHIO: [
        { ciudad: "OH - Akron", precio: 650 },
        { ciudad: "OH - Akron Canton", precio: 650 },
        { ciudad: "OH - Cincinnati", precio: 625 },
        { ciudad: "OH - Cleveland", precio: 650 },
        { ciudad: "OH - Cleveland East", precio: 650 },
        { ciudad: "OH - Cleveland West", precio: 650 },
        { ciudad: "OH - Columbus", precio: 725 },
        { ciudad: "OH - Dayton", precio: 675 }
    ],
    MICHIGAN: [
        { ciudad: "MI - Detroit", precio: 850 },
        { ciudad: "MI - Flint", precio: 760 },
        { ciudad: "MI - Grand Rapids", precio: 925 },
        { ciudad: "MI - Ionia", precio: 760 },
        { ciudad: "MI - Kincheloe", precio: 1150 },
        { ciudad: "MI - Lansing", precio: 760 },
        { ciudad: "MI - Wayland", precio: 925 }
    ],
    CONNECTICUT: [
        { ciudad: "CT - Hartford", precio: 295 },
        { ciudad: "CT - East Gramby", precio: 300 },
        { ciudad: "CT - Middletown", precio: 295 }
    ],
    MASSACHUSETTS: [
        { ciudad: "MA - Boston", precio: 525 },
        { ciudad: "MA - Shirley", precio: 480 },
        { ciudad: "MA - Freetown", precio: 390 },
        { ciudad: "MA - North Boston", precio: 490 },
        { ciudad: "MA - South Boston", precio: 390 },
        { ciudad: "MA - Taunton", precio: 390 },
        { ciudad: "MA - Templeton", precio: 525 },
        { ciudad: "MA - West Warren", precio: 470 }
    ],
    ILLINOIS: [
        { ciudad: "IL - Chicago North", precio: 610 },
        { ciudad: "IL - Chicago South", precio: 610 },
        { ciudad: "IL - Chicago West", precio: 610 },
        { ciudad: "IL - Wheeling", precio: 630 },
        { ciudad: "IL - Lincoln", precio: 970 },
        { ciudad: "IL - Peoria", precio: 1100 }
    ],
    WISCONSIN: [
        { ciudad: "WI - Appleton", precio: 795 },
        { ciudad: "WI - Madison", precio: 775 },
        { ciudad: "WI - Milwaukee", precio: 775 },
        { ciudad: "WI - Portage", precio: 795 }
    ],
    TEXAS: [
        { ciudad: "TX - Abilene", precio: 325 },
        { ciudad: "TX - Amarillo", precio: 420 },
        { ciudad: "TX - Andrews", precio: 425 },
        { ciudad: "TX - Austin", precio: 265 },
        { ciudad: "TX - Austin North", precio: 600 },
        { ciudad: "TX - Corpus Christi", precio: 260 },
        { ciudad: "TX - Crashed Toys Dallas", precio: 585 },
        { ciudad: "TX - Dallas", precio: 250 },
        { ciudad: "TX - Dallas South", precio: 250 },
        { ciudad: "TX - El Paso", precio: 400 },
        { ciudad: "TX - Fort Worth North", precio: 270 },
        { ciudad: "TX - Ft. Worth", precio: 255 },
        { ciudad: "TX - Houston", precio: 145 },
        { ciudad: "TX - Houston East", precio: 130 },
        { ciudad: "TX - Houston South", precio: 160 },
        { ciudad: "TX - Houston North", precio: 125 },
        { ciudad: "TX - Longview", precio: 250 },
        { ciudad: "TX - Lubbock", precio: 425 },
        { ciudad: "TX - Lufkin", precio: 245 },
        { ciudad: "TX - McAllen", precio: 765 },
        { ciudad: "TX - Permian Basin", precio: 425 },
        { ciudad: "TX - San Antonio", precio: 245 },
        { ciudad: "TX - San Antonio South", precio: 245 },
        { ciudad: "TX - Waco", precio: 270 }
    ],
    NEW_MEXICO: [
        { ciudad: "NM - Albuquerque", precio: 570 }
    ],
    OKLAHOMA: [
        { ciudad: "OK - Moore", precio: 450 },
        { ciudad: "OK - Oklahoma City", precio: 450 },
        { ciudad: "OK - Portland", precio: 450 },
        { ciudad: "OK - Tulsa", precio: 450 }
    ],
    ARKANSAS: [
        { ciudad: "AR - Fayetteville", precio: 475 },
        { ciudad: "AR - Little Rock", precio: 400 }
    ],
    LOUISIANA: [
        { ciudad: "LA - Baton Rouge", precio: 340 },
        { ciudad: "LA - Lafayette", precio: 275 },
        { ciudad: "LA - New Orleans", precio: 350 },
        { ciudad: "LA - New Orleans East", precio: 400 },
        { ciudad: "LA - Shreveport", precio: 290 }
    ],
    KANSAS: [
        { ciudad: "KS - Kansas City", precio: 550 },
        { ciudad: "KS - Wichita", precio: 500 }
    ],
    MISSOURI: [
        { ciudad: "MO - Columbia", precio: 715 },
        { ciudad: "MO - Kansas City", precio: 750 },
        { ciudad: "MO - Sikeston", precio: 795 },
        { ciudad: "MO - Springfield", precio: 675 },
        { ciudad: "MO - St. Louis", precio: 675 }
    ],
    NEBRASKA: [
        { ciudad: "NE - Lincoln", precio: 790 },
        { ciudad: "NE - Omaha", precio: 785 }
    ],
    COLORADO: [
        { ciudad: "CO - Colorado Springs", precio: 670 },
        { ciudad: "CO - Denver", precio: 645 },
        { ciudad: "CO - Denver East", precio: 700 }
    ],
    ARIZONA: [
        { ciudad: "AZ - Phoenix", precio: 800 },
        { ciudad: "AZ - Tucson", precio: 950 }
    ]
};
