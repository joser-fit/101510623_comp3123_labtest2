# Weather App

This React app shows current weather for a city. It loads Toronto first, and users can search for another city. The weather card shows the temperature, conditions, humidity, wind speed, and pressure.

I used the OpenWeatherMap Current Weather API and RxJS to handle the weather request. Temperatures are displayed in Celsius.

## Run locally

1. Run `npm install`.
2. Create `.env.local` beside `package.json` and add:
   ```env
   VITE_OPENWEATHER_API_KEY=your_own_api_key
   ```
3. Run `npm run dev` and open the local URL shown in the terminal.

## Screenshots

### Toronto on page load

![Toronto weather](screenshots/1-toronto.png)

### Madrid search result

![Madrid weather](screenshots/2-madrid.png)

### City not found

![City not found message](screenshots/3-city-not-found.png)

### Postman result

![PostMan Screenshot](screenshots/ 4-postman-Toronto.png)