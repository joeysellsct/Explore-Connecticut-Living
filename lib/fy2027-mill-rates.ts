// Connecticut Office of Policy and Management (OPM), FY2027 real/personal property municipal base rates.
// October 1, 2025 Grand List; FY2027 runs July 1, 2026 through June 30, 2027.
// Official source: https://data.ct.gov/Local-Government/Mill-Rates-for-FY-2014-2027/emyx-j53e
// Municipal base rates only. Special districts, boroughs, exemptions, phase-ins and
// actual assessed values may change a parcel's tax bill. Never use for motor vehicles.
// Verified 2026-12-18 from the OPM FY2027 API: 169 municipal base rows.
// Selected town codes 1–169 whose service district code equals the town code.
// All existing 50 rates rechecked; special districts and boroughs excluded.
// Absence from this map means the rate has NOT been verified for this site.
// Hamden cross-check (2026-11-15): its Tax Office independently confirms 53.67 for FY2026–27
// and warns that the October 1, 2024 revaluation is phased in over four years.
// https://www.hamden.com/240/Tax-Office
// The base mill rate alone cannot reproduce a Hamden parcel's phase-in-adjusted bill.
export const fy2027MillRates: Readonly<Record<string, number>> = {
 'andover':31.58,'ansonia':29.46,'ashford':27.8,'avon':31.8,
 'barkhamsted':24.27,'beacon-falls':23.67,'berlin':31.15,'bethany':29.99,
 'bethel':31.71,'bethlehem':23.57,'bloomfield':34.4,'bolton':33.97,
 'bozrah':24,'branford':22.16,'bridgeport':27.95,'bridgewater':19.75,
 'bristol':35.3,'brookfield':29.97,'brooklyn':23.31,'burlington':27.3,
 'canaan':23.81,'canterbury':17,'canton':33.2,'chaplin':32.884,
 'cheshire':31.36,'chester':27.78,'clinton':22.24,'colchester':29.92,
 'colebrook':25,'columbia':30.75,'cornwall':16.62,'coventry':24.21,
 'cromwell':29.28,'danbury':25.23,'darien':16.05,'deep-river':22.59,
 'derby':38.44,'durham':28,'eastford':22.2,'east-granby':31.1,
 'east-haddam':28.67,'east-hampton':27.79,'east-hartford':47.24,'east-haven':35.78,
 'east-lyme':28.95,'easton':33.15,'east-windsor':26.64,'ellington':25.42,
 'enfield':33.11,'essex':19.26,'fairfield':19.19,'farmington':27.36,
 'franklin':21.25,'glastonbury':33.73,'goshen':16.7,'granby':34.47,
 'greenwich':10.125,'griswold':27.87,'groton':25.29,'guilford':28.4,
 'haddam':24.98,'hamden':53.67,'hampton':21.48,'hartford':69.95,
 'hartland':23.75,'harwinton':23.1,'hebron':36.96,'kent':17.34,
 'killingly':21.86,'killingworth':28.47,'lebanon':22.5,'ledyard':25.78,
 'lisbon':27.7,'litchfield':20.5,'lyme':14.5,'madison':23.06,
 'manchester':41,'mansfield':20,'marlborough':27.1,'meriden':29.99,
 'middlebury':26.46,'middlefield':31.96,'middletown':33.3,'milford':28.67,
 'monroe':29.88,'montville':31.43,'morris':19.41,'naugatuck':40.44,
 'new-britain':39.18,'new-canaan':16.967,'new-fairfield':27.54,'new-hartford':27.57,
 'new-haven':39.962,'newington':29.41,'new-london':27.1,'new-milford':23.5,
 'newtown':29.26,'norfolk':22.49,'north-branford':28.81,'north-canaan':24.75,
 'north-haven':30.56,'north-stonington':17.5,'norwalk':32,'norwich':34.15,
 'old-lyme':16.86,'old-saybrook':15.77,'orange':27.4,'oxford':20.55,
 'plainfield':20.56,'plainville':35.86,'plymouth':28.73,'pomfret':21.03,
 'portland':36.36,'preston':25.52,'prospect':28.47,'putnam':18.5,
 'redding':30.47,'ridgefield':28.36,'rocky-hill':31.7,'roxbury':13,
 'salem':30.2,'salisbury':9.8,'scotland':32.62,'seymour':28.64,
 'sharon':11.15,'shelton':15.51,'sherman':17.41,'simsbury':33.67,
 'somers':23.46,'southbury':25.4,'southington':23.29,'south-windsor':37.01,
 'sprague':30.7,'stafford':25.59,'stamford':28.47,'sterling':21.94,
 'stonington':19.2,'stratford':37.73,'suffield':24.1,'thomaston':27.21,
 'thompson':19.68,'tolland':27.78,'torrington':33.46,'trumbull':37.42,
 'union':22.76,'vernon':36.31,'voluntown':20.78,'wallingford':24.57,
 'warren':12.75,'washington':10.85,'waterbury':43.34,'waterford':24.54,
 'watertown':30.04,'westbrook':23.25,'west-hartford':46.77,'west-haven':25.58,
 'weston':24.57,'westport':13.2,'wethersfield':39.98,'willington':26.3,
 'wilton':25.0623,'winchester':30,'windham':27.85,'windsor':28.88,
 'windsor-locks':22.25,'wolcott':28.9,'woodbridge':33.99,'woodbury':25.04,
 'woodstock':20.21,
};
export const fy2027MillRateSource = 'https://data.ct.gov/Local-Government/Mill-Rates-for-FY-2014-2027/emyx-j53e';
