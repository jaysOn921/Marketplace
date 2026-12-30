/**
 * Swahili for the messages the shared form schemas give. The web app checks forms before
 * sending them and the API checks them again, so both translate from this one list.
 * Keys are the English text; {n} matches a number.
 */
export const FORM_MESSAGES_SW: Record<string, string> = {
  'Enter a valid email address.': 'Weka barua pepe halali.',
  'Enter a name.': 'Weka jina.',
  'Enter your name.': 'Weka jina lako.',
  'Enter a shop name.': 'Weka jina la duka.',
  'Enter a title.': 'Weka kichwa.',
  'Enter the town or city.': 'Weka mji.',
  'Enter your town or city.': 'Weka mji wako.',
  'Enter your password.': 'Weka nenosiri lako.',
  'Enter your current password.': 'Weka nenosiri lako la sasa.',
  'Enter your password to confirm.': 'Weka nenosiri lako ili kuthibitisha.',
  'You need to accept the terms and privacy policy.':
    'Unahitaji kukubali masharti na sera ya faragha.',
  'You must be 18 or older to use TZed.': 'Lazima uwe na miaka 18 au zaidi kutumia TZed.',
  'Enter the 6-digit code from your app, or a backup code.':
    'Weka namba 6 kutoka kwenye programu yako, au namba ya akiba.',
  'That code is not right. Check the app and try again.':
    'Namba hiyo si sahihi. Angalia programu kisha ujaribu tena.',
  'Please sign in again: the code step timed out or had too many tries.':
    'Tafadhali ingia tena: hatua ya namba imepitwa na muda au imejaribiwa mara nyingi mno.',
  'Two-step sign-in is already on.': 'Kuingia kwa hatua mbili tayari kumewashwa.',
  'Two-step sign-in is not on for this user.':
    'Kuingia kwa hatua mbili hakujawashwa kwa mtumiaji huyu.',
  'Start the set-up again.': 'Anza kuweka upya.',
  'Admins must keep two-step sign-in on.':
    'Wasimamizi lazima waache kuingia kwa hatua mbili kukiwa kumewashwa.',
  'Turn on two-step sign-in in My account to use the admin tools.':
    'Washa kuingia kwa hatua mbili kwenye Akaunti yangu ili kutumia zana za wasimamizi.',
  'Two-step sign-in was turned off': 'Kuingia kwa hatua mbili kumezimwa',
  'The TZed team turned off two-step sign-in on your account, as you asked.':
    'Timu ya TZed imezima kuingia kwa hatua mbili kwenye akaunti yako, kama ulivyoomba.',
  "Sign in with your password and turn it on again from My account. If you didn't ask for this, contact support straight away.":
    'Ingia kwa nenosiri lako kisha ukuwashe tena kupitia Akaunti yangu. Kama hukuomba hili, wasiliana na huduma kwa wateja mara moja.',
  'Enter a valid phone number.': 'Weka namba ya simu halali.',
  'Use at least {n} characters.': 'Tumia angalau herufi {n}.',
  'Use at most {n} characters.': 'Tumia herufi {n} au chache zaidi.',
  'At least 1.': 'Angalau 1.',
  'At most {n}.': 'Zisizozidi {n}.',
  'Add a short note about your decision.': 'Andika maelezo mafupi kuhusu uamuzi wako.',
  'Add a short subject.': 'Andika kichwa kifupi.',
  'Choose a rating from 1 to 5 stars.': 'Chagua nyota kuanzia 1 hadi 5.',
  'Choose at least one seller to order from.': 'Chagua angalau muuzaji mmoja wa kuagiza kwake.',
  'Describe the item in at least 20 characters.': 'Eleza bidhaa kwa angalau herufi 20.',
  'Explain the outcome to both sides (at least 10 characters).':
    'Eleza matokeo kwa pande zote mbili (angalau herufi 10).',
  'Give a short reason (shown to the person).': 'Toa sababu fupi (itaonyeshwa kwa mhusika).',
  'Please describe what happened (at least 10 characters).':
    'Tafadhali eleza kilichotokea (angalau herufi 10).',
  'Tell the seller what to fix (at least 5 characters).':
    'Mweleze muuzaji cha kurekebisha (angalau herufi 5).',
  'Tell us a bit more (at least 10 characters).': 'Tueleze zaidi kidogo (angalau herufi 10).',
  'That looks too high for TZS per ZMW.': 'Hiyo inaonekana juu mno kwa TZS kwa ZMW moja.',
  'That looks too low for TZS per ZMW.': 'Hiyo inaonekana chini mno kwa TZS kwa ZMW moja.',
  'That price is too high.': 'Bei hiyo ni kubwa mno.',
  'Write a message.': 'Andika ujumbe.',
  'Write a reply.': 'Andika jibu.',
  'Write at least a short paragraph.': 'Andika angalau aya fupi.',
  'Choose a category.': 'Chagua kundi.',
  'Choose a region or province in your country.': 'Chagua mkoa au jimbo katika nchi yako.',

  'Choose Tanzania or Zambia.': 'Chagua Tanzania au Zambia.',
  'Choose your region or province.': 'Chagua mkoa au jimbo lako.',
  'Choose a region or province.': 'Chagua mkoa au jimbo.',
  'Choose the condition.': 'Chagua hali ya bidhaa.',
  'Enter a price.': 'Weka bei.',
  'Enter a price above zero.': 'Weka bei iliyo zaidi ya sifuri.',
  'Enter how many you have.': 'Weka idadi uliyonayo.',
  'Choose one of the listed times.': 'Chagua mojawapo ya muda ulioorodheshwa.',
  'Choose how you want to get the item.': 'Chagua jinsi unavyotaka kupata bidhaa.',
  'Choose how you want to get the items.': 'Chagua jinsi unavyotaka kupata bidhaa.',
  'Choose how many.': 'Chagua idadi.',
  'Use a whole number.': 'Tumia namba kamili.',
  'Choose what the problem is.': 'Chagua tatizo ni nini.',
  'Choose a reason.': 'Chagua sababu.',
  'Please tell us what is wrong.': 'Tafadhali tueleze tatizo ni nini.',
  'This browser’s notification service is not supported.':
    'Huduma ya arifa ya kivinjari hiki haitumiki hapa.',
  'Choose at least one way to get the item to the buyer.':
    'Chagua angalau njia moja ya kumfikishia mnunuzi bidhaa.',
  'Please confirm you understand import duty may apply to cross-border orders.':
    'Tafadhali thibitisha unaelewa kuwa ushuru wa forodha unaweza kutozwa kwa oda za kuvuka mpaka.',
  'Enter the rate.': 'Weka kiwango.',
  'Enter a rate above zero.': 'Weka kiwango kilicho zaidi ya sifuri.',
  'Enter a Tanzanian number, e.g. 0712 345 678.': 'Weka namba ya Tanzania, k.m. 0712 345 678.',
  'Enter a Zambian number, e.g. 0977 123 456.': 'Weka namba ya Zambia, k.m. 0977 123 456.',
};
