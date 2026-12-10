// main.js

/*
 * Проєкт розкладено на три файли:
 * - services.js — дані (масив services);
 * - report.js — бере services і друкує прайс;
 * - main.js — запускає звіт.
 * Файли поки без export/import. Додай їх, щоб усе запрацювало:
 * 1. services.js — іменований export для services.
 * 2. report.js — іменований import services і default export функції printPriceList.
 * 3. main.js — default import printPriceList із "./report.js".
 */

// Додай тут default import printPriceList з "./report.js"

import printPriceList from './report';

printPriceList();
