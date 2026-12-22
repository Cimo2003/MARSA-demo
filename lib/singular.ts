// "1 orders wait" -> "1 order waits". New stores count from one, so every sentence with a
// number in it goes through here. One entry per wording used in content/desk.
const ONE: ReadonlyArray<[RegExp, string]> = [
  // English
  [/^ orders wait\b/, ' order waits'],
  [/^ orders are\b/, ' order is'],
  [/^ parcels are\b/, ' parcel is'],
  [/^ products have\b/, ' product has'],
  [/^ products miss\b/, ' product misses'],
  [/^ (more |fewer )?(order|parcel|product|customer|request|visit|day)s\b/, ' $1$2'],
  // French
  [/^ commandes attendent\b/, ' commande attend'],
  [/^ clients ont\b/, ' client a'],
  [/^ produits n’ont\b/, ' produit n’a'],
  [/^ colis sont prêts\b/, ' colis est prêt'],
  [/^ colis prêts\b/, ' colis prêt'],
  [/^ colis envoyés\b/, ' colis envoyé'],
  [/^ demandes restantes\b/, ' demande restante'],
  [/^ (commande|client|produit|visite|jour)s\b/, ' $1'],
  [/^ (livré|vendu)(e?)s\b/, ' $1$2'],
];
const ONE_AR: ReadonlyArray<[RegExp, string]> = [
  [/^ طلبات/, 'طلب واحد'],
  [/^ طرود/, 'طرد واحد'],
  [/^ منتجات/, 'منتج واحد'],
  [/^ زبائن/, 'زبون واحد'],
  [/^ أيام/, 'يوم واحد'],
];

/** "{n} orders" + { n: 1 } -> "1 order". */
export function fillCount(t: string, p: Record<string, string | number>): string {
  return t.replace(/\{(\w+)\}([^{]*)/g, (_, k: string, rest: string) => {
    const v = String(p[k] ?? '');
    if (v !== '1') return v + rest;
    const ar = ONE_AR.find(([re]) => re.test(rest));
    if (ar) return rest.replace(ar[0], ar[1]);
    const one = ONE.find(([re]) => re.test(rest));
    return v + (one ? rest.replace(one[0], one[1]) : rest);
  });
}
