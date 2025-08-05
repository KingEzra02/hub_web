 document.querySelectorAll('.tab-btn').forEach(button => {
            button.addEventListener('click', () => {
                // Remove active class from all buttons and content
                document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
                document.querySelectorAll('.tab-content').forEach(content => content.classList.remove('active'));
                
                // Add active class to clicked button
                button.classList.add('active');
                
                // Show corresponding content
                const tabId = button.getAttribute('data-tab');
                document.getElementById(tabId).classList.add('active');
            });
        });

        // File Transfer Calculator
        document.getElementById('calculate-transfer').addEventListener('click', () => {
            const fileSize = parseFloat(document.getElementById('file-size').value);
            const fileUnit = document.getElementById('file-unit').value;
            const transferSpeed = parseFloat(document.getElementById('transfer-speed').value);
            const speedUnit = document.getElementById('speed-unit').value;
            
            if (isNaN(fileSize) || isNaN(transferSpeed) || fileSize <= 0 || transferSpeed <= 0) {
                alert('Please enter valid positive numbers for file size and transfer speed.');
                return;
            }
            
            // Convert file size to bits
            let fileSizeInBits;
            switch(fileUnit) {
                case 'bytes': fileSizeInBits = fileSize * 8; break;
                case 'kb': fileSizeInBits = fileSize * 8 * 1024; break;
                case 'mb': fileSizeInBits = fileSize * 8 * 1024 * 1024; break;
                case 'gb': fileSizeInBits = fileSize * 8 * 1024 * 1024 * 1024; break;
                case 'tb': fileSizeInBits = fileSize * 8 * 1024 * 1024 * 1024 * 1024; break;
                default: fileSizeInBits = fileSize;
            }
            
            // Convert speed to bits per second
            let speedInBps;
            switch(speedUnit) {
                case 'bps': speedInBps = transferSpeed; break;
                case 'kbps': speedInBps = transferSpeed * 1000; break;
                case 'mbps': speedInBps = transferSpeed * 1000000; break;
                case 'gbps': speedInBps = transferSpeed * 1000000000; break;
                default: speedInBps = transferSpeed;
            }
            
            // Calculate time in seconds
            const timeInSeconds = fileSizeInBits / speedInBps;
            
            // Convert to hours, minutes, seconds
            const hours = Math.floor(timeInSeconds / 3600);
            const minutes = Math.floor((timeInSeconds % 3600) / 60);
            const seconds = Math.floor(timeInSeconds % 60);
            
            // Display results
            document.getElementById('total-time').textContent = `${timeInSeconds.toFixed(2)} seconds`;
            document.getElementById('hours').textContent = hours;
            document.getElementById('minutes').textContent = minutes;
            document.getElementById('seconds').textContent = seconds;
            document.getElementById('transfer-result').style.display = 'block';
        });

        // Temperature Converter
        document.getElementById('convert-temp').addEventListener('click', () => {
            const tempValue = parseFloat(document.getElementById('temp-value').value);
            const fromUnit = document.getElementById('from-unit').value;
            const toUnit = document.getElementById('to-unit').value;
            
            if (isNaN(tempValue)) {
                alert('Please enter a valid temperature value.');
                return;
            }
            
            // Convert to Celsius first
            let celsius;
            switch(fromUnit) {
                case 'celsius': celsius = tempValue; break;
                case 'fahrenheit': celsius = (tempValue - 32) * 5/9; break;
                case 'kelvin': celsius = tempValue - 273.15; break;
                default: celsius = tempValue;
            }
            
            // Convert from Celsius to target unit
            let result;
            switch(toUnit) {
                case 'celsius': result = celsius; break;
                case 'fahrenheit': result = (celsius * 9/5) + 32; break;
                case 'kelvin': result = celsius + 273.15; break;
                default: result = celsius;
            }
            
            // Display result
            document.getElementById('converted-temp').textContent = `${result.toFixed(2)} ${toUnit === 'celsius' ? '°C' : toUnit === 'fahrenheit' ? '°F' : 'K'}`;
            document.getElementById('temp-result').style.display = 'block';
        });

        // Scientific Notation Converter
        document.getElementById('convert-scientific').addEventListener('click', () => {
            const number = parseFloat(document.getElementById('normal-number').value);
            const precision = parseInt(document.getElementById('precision').value);
            
            if (isNaN(number)) {
                alert('Please enter a valid number.');
                return;
            }
            
            // Convert to scientific notation
            const sciNotation = number.toExponential(precision);
            
            // Display result
            document.getElementById('sci-notation').textContent = sciNotation;
            document.getElementById('sci-result').style.display = 'block';
        });

        // Metric Prefix Converter
        document.getElementById('convert-prefix').addEventListener('click', () => {
            const value = parseFloat(document.getElementById('prefix-value').value);
            const fromPrefix = document.getElementById('from-prefix').value;
            const toPrefix = document.getElementById('to-prefix').value;
            
            if (isNaN(value)) {
                alert('Please enter a valid number.');
                return;
            }
            
            // Define prefix multipliers
            const prefixMultipliers = {
                'pico': 1e-12,
                'nano': 1e-9,
                'micro': 1e-6,
                'milli': 1e-3,
                'base': 1,
                'kilo': 1e3,
                'mega': 1e6,
                'giga': 1e9,
                'tera': 1e12
            };
            
            // Convert to base unit first
            const baseValue = value * prefixMultipliers[fromPrefix];
            
            // Convert to target prefix
            const result = baseValue / prefixMultipliers[toPrefix];
            
            // Get prefix symbols for display
            const prefixSymbols = {
                'pico': 'p',
                'nano': 'n',
                'micro': 'μ',
                'milli': 'm',
                'base': '',
                'kilo': 'k',
                'mega': 'M',
                'giga': 'G',
                'tera': 'T'
            };
            
            // Format the result
            let formattedResult;
            if (Math.abs(result) < 0.0001 || Math.abs(result) > 1000000) {
                formattedResult = result.toExponential(4);
            } else {
                formattedResult = result.toFixed(6).replace(/\.?0+$/, '');
            }
            
            // Display result
            document.getElementById('converted-prefix').textContent = `${formattedResult} ${prefixSymbols[toPrefix]}`;
            document.getElementById('prefix-result').style.display = 'block';
        });

        // Initialize the first result container to be visible for demonstration
        document.addEventListener('DOMContentLoaded', () => {
            document.getElementById('transfer-result').style.display = 'block';
        });