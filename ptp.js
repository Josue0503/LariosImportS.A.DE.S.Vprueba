const fleteMatrizPTP = {
    "TEXAS": {
        "Sedan Hasta 15'": 1050,
        "Sedan Excep. Hasta 16'": 1075,
        "SUV Hasta 15'": 1075,
        "SUV Excep. Hasta 16'": 1335,
        "Pickup Sencillo Hasta 16'": 1335,
        "PickUp Xcab/Mini Van Hasta 17'": 1405,
        "17'1\" Hasta 17'3\"": 1525,
        "17'4\" Hasta 18'11\"": 1680,
        "Sobredimensionados 19' Hasta 21'": 1955,
        "Moto en Piso Hasta 7'00\"": 475,
        "Moto en Piso Desde 7'1\" y Up": 910,
        "Moto en PickUp": 450,
        "Carga Dentro de Vehículos": 175
    },
    "FLORIDA": {
        "Sedan Hasta 15'2\"": 830,
        "Sedan Excep. Hasta 16'": 905,
        "SUV Hasta 15'": 975,
        "SUV Excep. Hasta 16'": 995,
        "Pickup Sencillo Hasta 16'": 995,
        "PickUp Xcab/Mini Van Hasta 17'": 1325,
        "PickUp XCab/Double Cab Hasta 18'": 1415,
        "PickUp Full Size Hasta 20'": 1850,
        "Sobredimensionados Hasta 21'": 1950,
        "Moto en Piso (Hasta 7')": 475,
        "Moto en Piso (Más de 7')": 755,
        "Motocicletas Sobre PickUp": 450,
        "Carga Dentro de Vehículos": 200
    },
    "DELAWARE": {
        "Sedan Hasta 15'": 875,
        "Pequeños (15'1\" - 15'6\")": 975,
        "Medianos (15'7\" - 16'6\")": 1100,
        "Grandes (16'7\" - 16'11\")": 1295,
        "Grandes (17' - 17'6\")": 1445,
        "Extragrandes (17'7\" - 18'11\")": 1550,
        "Sobredimensionados (19' - 21'11\")": 1695,
        "Moto Sobre Piso (Hasta 7')": 650,
        "Moto Sobre Piso (Más de 7')": 925,
        "Motocicletas Sobre PickUp": 495,
        "Carga (Solo Repuestos)": 200
    }
};


const manualGruasPTP = {
    // --- PUERTO: FLORIDA (Solo IAA) ---
    "ALABAMA": { 
        "AL - Birmingham": 500, "AL - Birmingham North": 525, "AL - Dothan": 475, "AL - Huntsville": 500, "AL - Mobile": 475, "AL - Montgomery": 470, "AL - Tanner": 500
    },
    "GEORGIA": { 
        "GA - Atlanta East (Loganville)": 365, "GA - Atlanta North-Jefferson": 400, "GA - Atlanta South (Fairburn)": 385, "GA - Augusta": 400, "GA - Macon": 365, "GA - Savannah": 335, "GA - Tifton": 360
    },
    "FLORIDA": { 
        "FL - Clewiston": 175, "FL - Fort Myers": 220, "FL - Jacksonville": 250, "FL - Miami (Central)": 100, "FL - Miami North": 100, "FL - Orlando North": 220, "FL - Pensacola": 375, "FL - Tallahassee": 350, "FL - Tampa North": 230, "FL - West Palm Beach": 125
    },
    "NORTH_CAROLINA": { 
        "NC - Asheville": 550, "NC - Charlotte": 450, "NC - Greensboro": 450, "NC - Raleigh North (Knightdale)": 425, "NC - Wilmington": 550
    },
    "SOUTH_CAROLINA": { 
        "SC - Charleston": 350, "SC - Columbia": 350, "SC - Greenville": 385
    },
    "TENNESSEE": { 
        "TN - Chattanooga": 575, "TN - Knoxville": 560, "TN - Memphis": 550, "TN - Nashville": 550
    },
    "MISSISSIPPI": { 
        "MS - Grenada": 515, "MS - Jackson": 500
    },
    "INDIANA": { 
        "IN - Indianapolis": 775, "IN - Fort Wayne": 865, "IN - South Bend": 0 
    },
    "KENTUCKY": { 
        "KY - Bowling Green": 750, "KY - Lexington East": 750, "KY - Louisville North": 800, "KY - Ashland": 0
    },

    // --- PUERTO: DELAWARE (Solo IAA) ---
    "DELAWARE": { "DE - New Castle": 85 },
    "NEW_JERSEY": { 
        "NJ - Avenel": 170, "NJ - Central New Jersey (Morganville)": 170, "NJ - Glassboro East": 135, "NJ - Southern New Jersey": 130, "NJ - Trenton": 225
    },
    "NEW_YORK": { 
        "NY - Albany": 320, "NY - Albany Sublot": 400, "NY - Buffalo": 575, "NY - Buffalo Alden Sublot": 850, "NY - Long Island (Medford)": 295, "NY - Newburgh": 255, "NY - Rochester": 410, "NY - Syracuse": 360
    },
    "PENNSYLVANIA": { 
        "PA - Altoona": 345, "PA - Harrisburg": 190, "PA - Philadelphia East": 170, "PA - Pittsburgh North": 365, "PA - Scranton": 205, "PA - York Haven": 180
    },
    "MARYLAND": { 
        "MD - Baltimore": 210, "MD - Dundalk": 220, "MD - Elkton": 185, "MD - Seaford Sublot": 325, "MD - Washington DC": 210, "MD - Washington DC Sublot": 300
    },
    "VIRGINIA": { 
        "VA - Culpeper": 295, "VA - Fredericksburg": 315, "VA - Richmond East": 340, "VA - Roanoke": 515, "VA - Suffolk": 465
    },
    "OHIO": { 
        "OH - Akron Canton": 650, "OH - Cincinnati": 625, "OH - Cleveland West": 650, "OH - Columbus": 725, "OH - Dayton": 675
    },
    "MICHIGAN": { 
        "MI - Detroit": 850, "MI - Flint": 760, "MI - Grand Rapids": 925, "MI - Lansing": 760
    },
    "ILLINOIS": { 
        "IL - Chicago North": 610, "IL - Wheeling": 630, "IL - Lincoln": 970, "IL - Peoria": 1100
    },

    // --- PUERTO: TEXAS (Solo IAA) ---
    "TEXAS": { 
        "TX - Abilene": 325, "TX - Amarillo": 1100, "TX - Austin": 600, "TX - Corpus Christi": 650, "TX - Dallas (Grand Prairie)": 650, "TX - El Paso": 800, "TX - Fort Worth North": 700, "TX - Houston North": 700, "TX - Longview": 650, "TX - Lubbock": 425, "TX - McAllen": 765, "TX - San Antonio": 600, "TX - Waco": 700
    },
    "NEW_MEXICO": { "NM - Albuquerque": 570 },
    "OKLAHOMA": { 
        "OK - Oklahoma City": 725, "OK - Tulsa": 725
    },
    "ARKANSAS": { "AR - Fayetteville": 475, "AR - Little Rock": 400 },
    "LOUISIANA": { 
        "LA - Baton Rouge": 500, "LA - Lafayette": 495, "LA - New Orleans": 500, "LA - Shreveport": 500
    },
    "KANSAS": { "KS - Kansas City": 660, "KS - Wichita": 725 },
    "MISSOURI": { 
        "MO - Columbia": 715, "MO - Kansas City": 750, "MO - St. Louis": 675
    },
    "COLORADO": { 
        "CO - Colorado Springs": 975, "CO - Denver": 950, "CO - Brighton": 975
    },
    "IOWA": { "IA - Davenport": 985, "IA - Des Moines": 975 },

    // --- ESTADOS A COTIZAR ---
    "ARIZONA": { "AZ - Phoenix": 0, "AZ - Tucson": 0 },
    "CALIFORNIA": { "CA - Todas las ciudades": 0 },
    "NEVADA": { "NV - Todas las ciudades": 0 }
};

function normalizeStateKey(state) {
    return state.trim().toUpperCase().replace(/\s+/g, '_');
}

function normalizePrice(price) {
    if (typeof price === 'number') return price;
    if (typeof price !== 'string') return null;
    if (/A cotizar/i.test(price)) return null;
    const numeric = price.replace(/[^0-9.]/g, '');
    return numeric === '' ? null : parseFloat(numeric);
}

function normalizeGruasPTP(rawData) {
    return Object.fromEntries(
        Object.entries(rawData).map(([state, cities]) => [
            normalizeStateKey(state),
            Object.fromEntries(
                Object.entries(cities).map(([city, price]) => [city, normalizePrice(price)])
            )
        ])
    );
}

function buscarFallbackGrua(cities) {
    const fallbackEntry = Object.entries(cities).find(([city]) => /todas|all|todos/i.test(city));
    return fallbackEntry ? fallbackEntry[1] : null;
}

const normalizedGruasExtraido = (typeof gruasExtraido !== 'undefined')
    ? normalizeGruasPTP(gruasExtraido)
    : {};

// Use extracted PDF crane rates as authoritative when available.
// When a state has extracted city-level rates, keep only manual fallback entries
// ("todas", "all", "todos") from the old manual city list to avoid stale prices.
const gruasPTP = Object.keys({ ...manualGruasPTP, ...normalizedGruasExtraido }).reduce((acc, state) => {
    const manualCities = manualGruasPTP[state] || {};
    const extractedCities = normalizedGruasExtraido[state] || {};
    const manualFallback = Object.fromEntries(
        Object.entries(manualCities).filter(([city]) => /todas|all|todos/i.test(city))
    );

    const cities = Object.keys(extractedCities).length > 0
        ? manualFallback
        : manualCities;

    acc[state] = {
        ...cities,
        ...extractedCities
    };
    return acc;
}, {});

// Mapeo por zonas (Imagen 13)
const puertoMappingPTP = {
    "TEXAS": "TEXAS", "LOUISIANA": "TEXAS", "ARKANSAS": "TEXAS", "MISSOURI": "TEXAS", "OKLAHOMA": "TEXAS", "KANSAS": "TEXAS", "COLORADO": "TEXAS", "NEW_MEXICO": "TEXAS", "WYOMING": "TEXAS", "MONTANA": "TEXAS", "IDAHO": "TEXAS", "UTAH": "TEXAS", "ARIZONA": "TEXAS", "NEVADA": "TEXAS", "CALIFORNIA": "TEXAS", "OREGON": "TEXAS", "WASHINGTON": "TEXAS", "NEBRASKA": "TEXAS", "NORTH_DAKOTA": "TEXAS", "SOUTH_DAKOTA": "TEXAS", "IOWA": "TEXAS",
    "FLORIDA": "FLORIDA", "ALABAMA": "FLORIDA", "GEORGIA": "FLORIDA", "TENNESSEE": "FLORIDA", "MISSISSIPPI": "FLORIDA", "NORTH_CAROLINA": "FLORIDA", "SOUTH_CAROLINA": "FLORIDA",
    "DELAWARE": "DELAWARE", "NEW_JERSEY": "DELAWARE", "NEW_YORK": "DELAWARE", "MARYLAND": "DELAWARE", "PENNSYLVANIA": "DELAWARE", "VIRGINIA": "DELAWARE", "WEST_VIRGINIA": "DELAWARE", "ILLINOIS": "DELAWARE", "NEW_HAMPSHIRE": "DELAWARE", "CONNECTICUT": "DELAWARE", "MAINE": "DELAWARE", "MASSACHUSETTS": "DELAWARE", "RHODE_ISLAND": "DELAWARE", "VERMONT": "DELAWARE", "MICHIGAN": "DELAWARE", "WISCONSIN": "DELAWARE", "MINNESOTA": "DELAWARE", "OHIO": "DELAWARE"
};

function actualizarCategoriasPTP() {
    const estadoSel = document.getElementById("estado").value;
    const selectorPTP = document.getElementById("tamanoPTP");
    
    // 1. Buscamos a qué puerto pertenece el estado seleccionado (usando tu mapping)
    const puertoBase = puertoMappingPTP[estadoSel];
    
    // 2. Limpiamos las opciones que tenga actualmente el select
    selectorPTP.innerHTML = '<option value="">-- Seleccione Categoría PTP --</option>';
    
    // 3. Si el estado existe en el mapping y tiene tarifas en la matriz
    if (puertoBase && fleteMatrizPTP[puertoBase]) {
        const categorias = Object.keys(fleteMatrizPTP[puertoBase]);
        
        // 4. Creamos una opción nueva por cada categoría de la imagen
        categorias.forEach(cat => {
            let opt = document.createElement("option");
            opt.value = cat;
            opt.textContent = cat;
            selectorPTP.appendChild(opt);
        });
    } else {
        // En caso de que el estado no esté mapeado
        let opt = document.createElement("option");
        opt.textContent = "Sin servicio PTP disponible";
        selectorPTP.appendChild(opt);
    }
}