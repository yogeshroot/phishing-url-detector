# Phishing URL Detection System

A web-based application developed to identify potentially suspicious and phishing URLs using predefined URL analysis rules.

## About the Project

The **Phishing URL Detection System** is a web application developed as part of my MCA project. It helps users check whether a URL may be suspicious or potentially related to phishing attacks.

The application analyzes different URL characteristics and assigns risk scores based on predefined rules.

## Features

- Simple and user-friendly interface.
- URL input field for checking website links.
- Detects suspicious URL patterns.
- Assigns risk scores based on predefined conditions.
- Displays results using JavaScript alerts.
- Lightweight application that runs in a web browser.

## Technologies Used

- **HTML5** – For creating the webpage structure.
- **CSS3** – For designing and styling the user interface.
- **JavaScript** – For URL analysis and risk score calculation.

## Detection Techniques

The application checks URLs using the following rules:

| Detection Rule | Risk Score |
|---|---:|
| Missing HTTPS | +20 |
| Presence of @ symbol | +25 |
| URL length greater than 75 characters | +15 |
| IP address used instead of domain name | Based on detection rule |
| Suspicious keywords (login, verify, update, secure, bank, account) | Based on detection rule |

The final risk score is calculated using the matching rules.

## How to Run the Project

1. Download or clone this repository.
2. Open the project folder.
3. Open `index.html` in any modern web browser.
4. Enter a URL in the input field.
5. Click the Check button to analyze the URL.

## Project Structure

```text
phishing-url-detector/
│
├── index.html
├── style.css
└── script.js
```

## Project Purpose

The main objective of this project is to understand basic phishing URL detection techniques and demonstrate how JavaScript can be used to analyze suspicious URL patterns.

## Limitations

This project uses predefined rules and does not connect to a real-time phishing database or machine learning model. Therefore, its results are indicative and should not be treated as a guarantee that a website is safe.

## Future Improvements

- Integration with real-time threat intelligence APIs.
- Machine learning-based URL classification.
- Improved detection techniques.
- Better result visualization.

## Author

**Yogesh**

## Disclaimer

This project is developed for educational purposes as part of an academic project. It is intended to demonstrate basic phishing URL analysis techniques.
