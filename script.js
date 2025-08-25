// script.js

document.addEventListener('DOMContentLoaded', () => {
    const districtData = {
        'watson': {
            name: 'Watson',
            description: 'Distrito multicultural, repleto de mercados, bares clandestinos e zonas decadentes. Centro da cena noturna underground.',
            subdistricts: ['Little China', 'Kabuki', 'Northside', 'Arasaka Waterfront'],
            gangs: ['Maelstrom', 'Tyger Claws'],
            corps: ['Kiroshi Optics'],
            color: '#F59E0B',
            locations: [
                { name: 'Afterlife', description: 'Bar lendário onde mercenários se tornam lendas.' },
                { name: 'Totentanz', description: 'Clube dominado pela Maelstrom, música pesada e clientela brutal.' },
                { name: 'Bar Riot', description: 'Bar sofisticado de mercenários de elite.' },
                { name: "Lizzie's Bar", description: 'Ponto da gangue Tyger Claws, base de operações da Mox.' }
            ]
        },
        'city-center': {
            name: 'Centro da Cidade',
            description: 'Coração corporativo de Night City, repleto de arranha-céus e sedes de megacorporações.',
            subdistricts: ['Corpo Plaza', 'Downtown'],
            gangs: [],
            corps: ['Arasaka', 'Militech', 'NetWatch'],
            color: '#EF4444',
            locations: [
                { name: 'Torre Arasaka', description: 'Símbolo do poder absoluto da Arasaka.' },
                { name: 'Torre Militech', description: 'Quartel-general militarista da Militech.' },
                { name: 'Embaixada Europeia', description: 'Local de negociações políticas em Night City.' }
            ]
        },
        'westbrook': {
            name: 'Westbrook',
            description: 'Área da elite e da diversão de luxo. Clubes, cassinos e mansões exuberantes.',
            subdistricts: ['Japantown', 'Charter Hill', 'North Oaks'],
            gangs: ['Tyger Claws'],
            corps: ['Kang Tao'],
            color: '#EC4899',
            locations: [
                { name: 'Residência de Kerry Eurodyne', description: 'Mansão luxuosa da lenda do rock.' },
                { name: 'Clouds', description: 'Clube de entretenimento adulto em Japantown.' }
            ]
        },
        'heywood': {
            name: 'Heywood',
            description: 'Distrito residencial, mistura de luxo e pobreza, lar dos Valentinos.',
            subdistricts: ['Wellsprings', 'The Glen', 'Vista Del Rey'],
            gangs: ['Valentinos', '6th Street'],
            corps: [],
            color: '#8B5CF6',
            locations: [
                { name: 'El Coyote Cojo', description: 'Bar tradicional mexicano, ponto dos Valentinos.' }
            ]
        },
        'santo-domingo': {
            name: 'Santo Domingo',
            description: 'Zona industrial, com usinas e fábricas dominadas por corporações.',
            subdistricts: ['Arroyo', 'Rancho Coronado'],
            gangs: ['6th Street'],
            corps: ['PetroChem'],
            color: '#10B981',
            locations: [
                { name: 'Usina de Energia', description: 'Central de energia vital para Night City.' }
            ]
        },
        'pacifica': {
            name: 'Pacifica',
            description: 'Zona abandonada de luxo inacabado, dominada pelos Voodoo Boys.',
            subdistricts: ['Coastview', 'West Wind Estate'],
            gangs: ['Voodoo Boys', 'Animals'],
            corps: [],
            color: '#3B82F6',
            locations: [
                { name: 'Grand Imperial Mall', description: 'Shopping abandonado, agora território dos Animals.' }
            ]
        },
        'badlands': {
            name: 'Terras Baldias',
            description: 'Áreas desérticas fora da cidade, lar de nômades e contrabandistas.',
            subdistricts: [],
            gangs: ['Raffen Shiv', 'Aldecaldos'],
            corps: [],
            color: '#6B7280',
            locations: [
                { name: 'Acampamento Aldecaldos', description: 'Base principal dos nômades Aldecaldos.' }
            ]
        }
    };

    const locationData = {
        'marker-afterlife': 'Afterlife',
        'marker-tottentanz': 'Totentanz',
        'marker-riot': 'Bar Riot',
        'marker-lizzies': "Lizzie's Bar",
        'marker-arasaka': 'Torre Arasaka',
        'marker-militech': 'Torre Militech',
        'marker-embassy': 'Embaixada Europeia',
        'marker-kerry': 'Residência de Kerry Eurodyne',
        'marker-clouds': 'Clouds',
        'marker-elcoyote': 'El Coyote Cojo',
        'marker-powerplant': 'Usina de Energia',
        'marker-grandimperial': 'Grand Imperial Mall',
        'marker-aldecaldos': 'Acampamento Aldecaldos'
    };

    const districts = document.querySelectorAll('.district');
    const tooltip = document.getElementById('tooltip');
    const infoPanel = document.getElementById('info-panel');
    const infoContent = document.getElementById('info-content');
    const closePanelBtn = document.getElementById('close-panel');
    const mapContainer = document.getElementById('map-container');
    const locationMarkers = document.querySelectorAll('.location-marker');

    function showInfoPanel(districtId) {
        const data = districtData[districtId];
        if (!data) return;

        districts.forEach(d => d.classList.remove('active'));
        document.getElementById(districtId).classList.add('active');

        let subdistrictsHTML = data.subdistricts.length > 0 ?
            `<ul class="grid grid-cols-2 gap-2">${data.subdistricts.map(s => `<li>${s}</li>`).join('')}</ul>` :
            '<p>Nenhum bairro notável registrado.</p>';

        let gangsHTML = data.gangs.length > 0 ?
            `<ul class="grid grid-cols-2 gap-2">${data.gangs.map(g => `<li>${g}</li>`).join('')}</ul>` :
            '<p>Nenhuma presença de gangue significativa.</p>';

        let corpsHTML = data.corps.length > 0 ?
            `<ul class="grid grid-cols-2 gap-2">${data.corps.map(c => `<li>${c}</li>`).join('')}</ul>` :
            '<p>Nenhuma presença corporativa dominante.</p>';

        let locationsHTML = data.locations.length > 0 ?
            `<ul class="locations-list">${data.locations.map(l => `<li><strong>${l.name}</strong><span>${l.description}</span></li>`).join('')}</ul>` :
            '<p>Nenhum ponto de interesse registrado.</p>';

        infoContent.innerHTML = `
            <h2 style="color: ${data.color}; text-shadow: 0 0 10px ${data.color};">${data.name}</h2>
            <p>${data.description}</p>
            <div class="info-section">
                <h3>BAIRROS</h3>
                ${subdistrictsHTML}
            </div>
            <div class="info-section">
                <h3>LOCAIS NOTÁVEIS</h3>
                ${locationsHTML}
            </div>
            <div class="info-section">
                <h3>GANGUES DOMINANTES</h3>
                ${gangsHTML}
            </div>
            <div class="info-section">
                <h3>CORPORAÇÕES PRESENTES</h3>
                ${corpsHTML}
            </div>
        `;

        infoPanel.classList.add('visible');
    }

    function hideInfoPanel() {
        infoPanel.classList.remove('visible');
        districts.forEach(d => d.classList.remove('active'));
    }

    districts.forEach(district => {
        district.addEventListener('mouseover', () => {
            const data = districtData[district.id];
            if (data) {
                tooltip.textContent = data.name;
                tooltip.style.display = 'block';
            }
        });
        district.addEventListener('mousemove', (e) => {
            const rect = mapContainer.getBoundingClientRect();
            tooltip.style.left = `${e.clientX - rect.left + 15}px`;
            tooltip.style.top = `${e.clientY - rect.top + 15}px`;
        });
        district.addEventListener('mouseout', () => {
            tooltip.style.display = 'none';
        });
        district.addEventListener('click', (e) => {
            e.stopPropagation();
            showInfoPanel(district.id);
        });
    });

    locationMarkers.forEach(marker => {
        marker.addEventListener('mouseover', () => {
            const locationName = locationData[marker.id];
            if (locationName) {
                tooltip.textContent = locationName;
                tooltip.style.display = 'block';
            }
        });
        marker.addEventListener('mousemove', (e) => {
            const rect = mapContainer.getBoundingClientRect();
            tooltip.style.left = `${e.clientX - rect.left + 15}px`;
            tooltip.style.top = `${e.clientY - rect.top + 15}px`;
        });
        marker.addEventListener('mouseout', () => {
            tooltip.style.display = 'none';
        });
        marker.addEventListener('click', (e) => {
            e.stopPropagation();
            const districtId = marker.dataset.district;
            if (districtId) {
                showInfoPanel(districtId);
            }
        });
    });

    closePanelBtn.addEventListener('click', hideInfoPanel);

    document.addEventListener('click', (e) => {
        if (!infoPanel.contains(e.target) && !mapContainer.contains(e.target)) {
            hideInfoPanel();
        }
    });
});
