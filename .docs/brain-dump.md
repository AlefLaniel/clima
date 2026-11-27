# Projeto: Clima

Este projeto vai pegar a cidade e baseado nisso, consultar o clima naquela região, exibindo as principais informações de clima, temperatura, humidade e etc.

### Aspectos Técnicos

O projeto vai ser feito em Vite + Vanilla + Typescript

### Informações da API que será usada no projeto

Ele vai usar a API OpenMeteo, com os seguintes endponits:

#### Para pegar a latitude, longitude e timezone, baseado no nome da cidade:

https://geocoding-api.open-meteo.com/v1/search?name={NOME_DA_CIDADE}&count=1&language=pt&format=json

{NOME_DA_CIDADE} = Nome da cidade que o usuário digitou

Exemplo de resposta:
{
"results": [
{
"id": 3451190,
"name": "Rio de Janeiro",
"latitude": -22.90642,
"longitude": -43.18223,
"elevation": 12,
"feature_code": "PPLA",
"country_code": "BR",
"admin1_id": 3451189,
"admin2_id": 6322060,
"timezone": "America/Sao_Paulo",
"population": 6747815,
"country_id": 3469034,
"country": "Brasil",
"admin1": "Rio de Janeiro",
"admin2": "Rio de Janeiro"
}
],
"generationtime_ms": 0.10633469
}

Informações que PRECISAMOS:

- nome
- latitude
- longitude
- country_code
- timezone

#### Para pegar as informações do clima:

https://api.open-meteo.com/v1/forecast?latitude={LATITUDE}&longitude={LONGITUDE}&hourly=temperature_2m&current=precipitation_probability,temperature_2m,apparent_temperature,relative_humidity_2m,precipitation,weather_code,is_day,wind_speed_10m,wind_direction_10m&timezone={TIMEZONE}

{LATITUDE} = Latitude
{LONGITUDE} = Longitude
{TIMEZONE} = Timezone

Exemplo de Resposta:
{
"latitude": -22.952549,
"longitude": -43.215027,
"generationtime_ms": 0.225663185119629,
"utc_offset_seconds": -10800,
"timezone": "America/Sao_Paulo",
"timezone_abbreviation": "GMT-3",
"elevation": 12,
"current_units": {
"time": "iso8601",
"interval": "seconds",
"precipitation_probability": "%",
"temperature_2m": "°C",
"apparent_temperature": "°C",
"relative_humidity_2m": "%",
"wind_speed_10m": "km/h",
"is_day": "",
"wind_direction_10m": "°",
"precipitation": "mm",
"weather_code": "wmo code"
},
"current": {
"time": "2026-11-26T15:00",
"interval": 900,
"precipitation_probability": 94,
"temperature_2m": 24.2,
"apparent_temperature": 25.5,
"relative_humidity_2m": 84,
"wind_speed_10m": 22.2,
"is_day": 1,
"wind_direction_10m": 185,
"precipitation": 0,
"weather_code": 3
}
}
Informações que PRECISAMOS:
Na resposta eu tenho 2 itens:

- current_units tem as unidades de medida das propriedades
- current tem os valores das propriedades

Propriedades obrigatórioas:

- temperature_2m
- apparent_temperature
- relative_humidity_2m
- wind_speed_10m
- is_day
- wind_direction_10m
- precipitation_probability
- weather_code

#### Informação Importante:

Teremos um arquivo com as funções do OpenMeteo, para que o projeto não faça requisipção direta a API mas sim use as funções desse arquivo.

Fluxo de pesquisa para receber o nome da cidade e pegar as informações de clima:

- O usuário digita o nome da cidade
- O projeto pega o nome e usa o OpenMeteo para pegar a latitude, longitude e timezone dessa cidade.
- Ao pegar latitude, longitude e timezone, o projeto usa essas informações para fazer a requisição e pegar as informações do clima dessa localização.
- Caso não ache as informações da cidade, se comportar como se não tivesse achado nada.
- Caso ache as informações da cidade mas não as de clima, se comportar como se não tivesse achado nada.

A busca envolve as 2 requisições (buscar latitude/longitude/timezone + buscar clima), mas para o usuário é uma só, com loading.

As funções do OpenMeteo devem verificar se os parâmetros vieram, caso contrário, age como se não tivesse vindo.

### Aspectos visuais (design e UX)

Tem que ter Empty State.

Teremos uma área SUPERIO centralizada que tem apenas o campo de busca da cidade

O projeto terá um sidebar na esquerda com as seguintes informações:

- Temperatura
- Nome da cidade, Código do país
- Dia atual
- Se é dia/noite (baseado no is_day)
  -Weather Code

Na área principal:

- Humidade relativa
- Temperatura aparente
- Probabilidade de precipitação
- Velocidade/Direção do vento

Design geral:

- O projeto terá um fundo cinza escuro
- A parte superior não terá background,mas tanto o sidebar quanto a área principal ficarão dentro de uma div com bordas bem arredondada, fundo branco, contralizada e largura máxima de 800px.

Informações de interpretação sobre o Weather Code:
WMO Weather interpretation codes (WW)
Code Description
0 Clear sky
1 Mainly clear
2 Partly cloudy
3 Overcast
45 Fog
48 Depositing rime fog
51 Light drizzle
53 Moderate drizzle
55 Dense drizzle
56 Light freezing drizzle
57 Dense freezing drizzle
61 Slight rain
63 Moderate rain
65 Heavy rain
66 Light freezing rain
67 Heavy freezing rain
71 Slight snowfall
73 Moderate snowfall
75 Heavy snowfall
77 Snow grains
80 Slight rain showers
81 Moderate rain showers
82 Violent rain showers
85 Slight snow showers
86 Heavy snow showers
95 Thunderstorm
96 Thunderstorm with slight hail _
97 Heavy thunderstorm
99 Thunderstorm with heavy hail _
