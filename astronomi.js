// Data detail untuk setiap objek langit
const celestialObjectsData = {
    moon: {
        title: "Bulan (Moon)",
        description: "Bulan adalah satelit alami Bumi dengan diameter 3.474 km. Permukaannya dipenuhi kawah akibat tabrakan meteor selama miliaran tahun.",
        details: [
            { label: "Jarak dari Bumi", value: "384.400 km" },
            { label: "Diameter", value: "3.474 km" },
            { label: "Periode Orbit", value: "27.3 hari" },
            { label: "Gravitasi", value: "1.62 m/s² (16.5% Bumi)" },
            { label: "Suhu Permukaan", value: "-173°C hingga 127°C" },
            { label: "Fakta Menarik", value: "Bulan menjauh dari Bumi 3.8 cm per tahun" }
        ]
    },
    nebula: {
        title: "Nebula Orion (M42)",
        description: "Nebula Orion adalah awan gas dan debu raksasa sejauh 1.344 tahun cahaya. Merupakan tempat pembentukan bintang baru dan salah satu nebula paling terang di langit malam.",
        details: [
            { label: "Jarak", value: "1.344 tahun cahaya" },
            { label: "Diameter", value: "24 tahun cahaya" },
            { label: "Usia", value: "3 juta tahun" },
            { label: "Tipe", value: "Nebula Emisi" },
            { label: "Rasi Bintang", value: "Orion" },
            { label: "Fakta Menarik", value: "Dapat dilihat dengan mata telanjang" }
        ]
    },
    galaxy: {
        title: "Galaksi Andromeda (M31)",
        description: "Galaksi Andromeda adalah galaksi spiral terdekat dengan Bima Sakti, berjarak 2.5 juta tahun cahaya. Galaksi ini mengandung sekitar 1 triliun bintang.",
        details: [
            { label: "Jarak", value: "2.5 juta tahun cahaya" },
            { label: "Diameter", value: "220.000 tahun cahaya" },
            { label: "Jumlah Bintang", value: "1 triliun" },
            { label: "Tipe", value: "Galaksi Spiral" },
            { label: "Kecepatan", value: "110 km/detik mendekati Bima Sakti" },
            { label: "Fakta Menarik", value: "Akan bertabrakan dengan Bima Sakti dalam 4.5 miliar tahun" }
        ]
    },
    jupiter: {
        title: "Jupiter",
        description: "Planet Jupiter adalah planet terbesar di tata surya dengan diameter 139.820 km. Memiliki Bintik Merah Raksasa yang merupakan badai berusia ratusan tahun.",
        details: [
            { label: "Jarak dari Matahari", value: "778.5 juta km" },
            { label: "Diameter", value: "139.820 km" },
            { label: "Periode Orbit", value: "11.9 tahun Bumi" },
            { label: "Jumlah Bulan", value: "95 bulan" },
            { label: "Suhu", value: "-108°C" },
            { label: "Fakta Menarik", value: "Bisa menampung semua planet lain di tata surya" }
        ]
    }
};

// Interaksi teleskop dengan gambar asli
document.querySelectorAll('.celestial-object').forEach(object => {
    object.addEventListener('click', function() {
        const objectType = this.getAttribute('data-image');
        const objectData = celestialObjectsData[objectType];
        
        // Update informasi objek
        document.getElementById('objectTitle').textContent = objectData.title;
        document.getElementById('objectDescription').textContent = objectData.description;
        
        // Update detail objek
        const detailsContainer = document.getElementById('objectDetails');
        detailsContainer.innerHTML = objectData.details.map(detail => `
            <div class="detail-item">
                <strong>${detail.label}</strong>
                <span>${detail.value}</span>
            </div>
        `).join('');
        
        // Update kelas aktif
        document.querySelectorAll('.celestial-object').forEach(obj => {
            obj.classList.remove('active');
        });
        this.classList.add('active');
        
        // Update latar belakang teleskop
        const telescopeContainer = document.querySelector('.telescope-container');
        telescopeContainer.className = 'telescope-container';
        telescopeContainer.classList.add(`${objectType}-view`);
        
        // Efek animasi tambahan
        this.style.animation = 'pulse 0.5s ease';
        setTimeout(() => {
            this.style.animation = '';
        }, 500);
    });
});

// Animasi hover untuk objek langit
document.querySelectorAll('.celestial-object').forEach(object => {
    object.addEventListener('mouseenter', function() {
        this.style.transform = 'scale(1.15) translateY(-10px)';
    });
    
    object.addEventListener('mouseleave', function() {
        if (!this.classList.contains('active')) {
            this.style.transform = 'scale(1)';
        }
    });
});

// Animasi CSS untuk efek pulse
const style = document.createElement('style');
style.textContent = `
    @keyframes pulse {
        0% { transform: scale(1); }
        50% { transform: scale(1.25); }
        100% { transform: scale(1.2); }
    }
    
    .celestial-object {
        transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    }
`;
document.head.appendChild(style);

// Inisialisasi - pilih objek pertama secara default
document.addEventListener('DOMContentLoaded', function() {
    const firstObject = document.querySelector('.celestial-object');
    if (firstObject) {
        firstObject.click();
    }
});