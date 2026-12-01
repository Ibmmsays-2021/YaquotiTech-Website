// The sample request and the small sample screens of the use cases written as a flow
// (scripts/use-case-flow.mjs). They show what each step says; names, numbers and dates are samples.

const fld = (label, value) =>
  `<div class="u-fld u-req"><label>${label}</label><div>${value}</div></div>`;
const pill = (text, kind = 'ok') => `<span class="u-pill u-p-${kind}">${text}</span>`;
const row = (left, right, kind) =>
  `<div class="u-row"><span>${left}</span>${kind ? pill(right, kind) : `<span>${right}</span>`}</div>`;
const send = (sub, button) =>
  `<div class="u-row"><span class="u-sub">${sub}</span><span class="u-btn-ui u-pri">${button}</span></div>`;
const person = (name, role, sub) =>
  `<div class="u-person"><span class="u-av">${name[0]}</span><div><b>${name}</b>, ${role}<div class="u-sub">${sub}</div></div></div>`;
const msg = (text) => `<div class="u-msg">${text}</div>`;
const queue = (...items) =>
  `<ul class="u-qlist">${items.map(([a, b, k]) => `<li><span>${a}</span>${pill(b, k)}</li>`).join('')}</ul>`;
const hist = (...items) =>
  `<ul class="u-hist">${items.map(([a, b]) => `<li><span>${a}</span><span>${b}</span></li>`).join('')}</ul>`;

/**
 * For each page: the sample request of the hero, and the screens by step number. `head` is the bar of a
 * screen; `top` and `end` go around the ways the step can take, which come from the page itself. `state`
 * is the pill of each line of a list that comes from the page. `groups` are for parts without a number.
 */
export const SCREENS = {
  passport: {
    tracker: [
      'Passport renewal · Huda, citizen',
      'Application PS-20417, submitted on the citizen portal',
      'Delivered',
    ],
    stages: [
      'Applied',
      'Identity confirmed',
      'Paid',
      'Booked',
      'Checked',
      'Approved',
      'Print ordered',
      'Delivered',
      'Old one cancelled',
    ],
    '01': {
      head: ['Passport services', 'Citizen portal'],
      end:
        fld('Service', 'Renewal') +
        fld('Photo', 'huda-photo.jpg') +
        send('Huda · citizen', 'Submit'),
    },
    '02': {
      head: ['Identity check', 'National ID registry'],
      end: row('Huda · details match', 'Confirmed', 'sys'),
    },
    '03': { head: ['Passport fee', 'Payment gateway'], end: row('PS-20417', 'Paid', 'ok') },
    '04': {
      head: ['Biometrics appointment', 'Nearest office'],
      top: fld('Slot', 'Sunday, 10:00'),
      end: row('Fingerprints and photo', 'Booked', 'ok'),
    },
    '05': {
      head: ['Background checks', 'PS-20417'],
      state: [
        ['Cleared', 'ok'],
        ['Cleared', 'ok'],
        ['In progress', 'wait'],
      ],
    },
    '06': {
      head: ['Waiting for your approval', 'Passport officer'],
      end:
        person('Salem', 'passport officer', 'Every check is on the request') +
        row('Passport renewal · Huda', 'Approved', 'ok'),
    },
    '07': {
      head: ['Print order', 'Done by rule'],
      end: row('Approved data', 'Sent', 'sys') + row('Printing system', 'Received', 'ok'),
    },
    '08': {
      head: ['Delivery', 'Courier'],
      end: queue(
        ['Collected by the courier', 'SMS sent', 'sys'],
        ['Out for delivery', 'SMS sent', 'sys'],
        ['Delivered to Huda', 'Delivered', 'ok'],
      ),
    },
    '09': {
      head: ['History', pill('Completed')],
      end: hist(
        ['Step 01', 'Huda applied online'],
        ['Step 02', 'Identity confirmed by the registry'],
        ['Step 03', 'Fee paid'],
        ['Step 05', 'Checks completed'],
        ['Step 06', 'Salem approved'],
        ['Step 08', 'Delivered to the door'],
        ['Step 09', 'Old passport cancelled'],
      ),
    },
  },
  'business-licence': {
    tracker: [
      'Café licence · Majed, entrepreneur',
      'Application BL-7730, submitted on the portal',
      'Issued',
    ],
    stages: [
      'Applied',
      'Company verified',
      'Agencies chosen',
      'Reviewed',
      'Corrected',
      'Inspected',
      'All approved',
      'Paid',
      'Issued',
      'Open',
    ],
    '01': {
      head: ['Business licence', 'Citizen portal'],
      end:
        fld('Business activity', 'Café') +
        fld('Lease contract', 'lease.pdf') +
        send('Majed · applicant', 'Submit'),
    },
    '02': {
      head: ['Company check', 'Business registry'],
      end: row('Commercial registration', 'Verified', 'sys'),
    },
    '03': {
      head: ['Required agencies', 'Chosen by rule'],
      end: row('Activity: café', '3 agencies', 'sys'),
    },
    '04': {
      head: ['Agency reviews', 'Sub-requests'],
      state: [
        ['Approved', 'ok'],
        ['In review', 'wait'],
        ['Corrections', 'late'],
      ],
    },
    '05': {
      head: ['Sent back to you', 'Health authority'],
      end:
        msg('Please attach the kitchen layout.') +
        fld('Kitchen layout', 'kitchen-layout.pdf') +
        send('The other agencies carry on', 'Send back'),
    },
    '06': {
      head: ['Site inspection', 'On the phone'],
      end: queue(
        ['Fire exits', 'Passed', 'ok'],
        ['Signage', 'Passed', 'ok'],
        ['Food storage', 'Passed', 'ok'],
      ),
    },
    '07': {
      head: ['Application BL-7730', 'Waiting for all'],
      end: queue(
        ['Municipality', 'Approved', 'ok'],
        ['Civil defence', 'Approved', 'ok'],
        ['Health authority', 'In review', 'wait'],
      ),
    },
    '08': { head: ['Licence fee', 'Payment gateway'], end: row('BL-7730', 'Paid', 'ok') },
    '09': {
      head: ['Licence', 'Licensing system'],
      end: row('Licence created', 'Done', 'sys') + row('Agency approvals', 'On record', 'ok'),
    },
    10: {
      head: ['History', pill('Completed')],
      end: hist(
        ['Step 01', 'Majed applied once'],
        ['Step 04', 'Agencies reviewed'],
        ['Step 06', 'Inspection passed'],
        ['Step 08', 'Fee paid'],
        ['Step 09', 'Licence issued'],
        ['Step 10', 'Renewal reminder set by rule'],
      ),
    },
  },
  'pre-authorization': {
    tracker: [
      'Knee MRI · Amal, patient',
      'Pre-authorization PA-3312, ordered by Dr. Nasser',
      'Approved',
    ],
    stages: ['Ordered', 'Covered', 'Sent to insurer', 'Answered', 'Booked', 'Patient told'],
    '01': {
      head: ['Procedure order', 'Self-service'],
      end:
        fld('Procedure', 'MRI of the knee') +
        fld('Medical report', 'report-amal.pdf') +
        send('Dr. Nasser', 'Submit request'),
    },
    '02': {
      head: ['Eligibility check', 'Insurer'],
      end: row('Amal · policy active', 'Covered', 'sys'),
    },
    '03': {
      head: ['Pre-authorization', 'Done by rule'],
      end: row('Diagnosis and procedure', 'Sent', 'sys') + row('Medical report', 'Sent', 'sys'),
    },
    '04': {
      head: ['Insurer’s answer', 'Checked automatically'],
      end: row('PA-3312', 'Approved by rule', 'sys'),
    },
    '05': {
      head: ['Appointment', 'Hospital information system'],
      end: row('Knee MRI · Amal', 'Booked', 'ok') + row('Approval number', 'Attached', 'sys'),
    },
    '06': {
      head: ['History', pill('Completed')],
      end: hist(
        ['Step 01', 'Dr. Nasser ordered the MRI'],
        ['Step 02', 'Coverage confirmed'],
        ['Step 03', 'Sent to the insurer'],
        ['Step 04', 'Approved by the insurer'],
        ['Step 05', 'Appointment booked'],
        ['Step 06', 'Amal told by SMS'],
      ),
    },
  },
  credentialing: {
    tracker: [
      'Dr. Reem, cardiology',
      'Credentialing request CR-0581, raised by medical staffing',
      'Privileged',
    ],
    stages: [
      'Requested',
      'Documents sent',
      'Licence valid',
      'Recommended',
      'Committee approved',
      'Privileges granted',
      'Access opened',
    ],
    '01': {
      head: ['Credentialing request', 'Medical staffing'],
      end:
        fld('Specialty', 'Cardiology') +
        fld('Licence expiry date', '30 June') +
        send('Dr. Reem · Cardiology', 'Submit request'),
    },
    '02': {
      head: ['Documents · Dr. Reem', 'Google Form'],
      end:
        fld('Licence', 'licence.pdf') +
        fld('Degrees and certificates', 'certificates.pdf') +
        row('Dr. Reem', 'Received', 'sys'),
    },
    '03': {
      head: ['Licence check', 'Health authority'],
      end: row('Dr. Reem · licence', 'Valid', 'sys'),
    },
    '04': {
      head: ['Waiting for your approval', 'Department chair'],
      end:
        person('Fahad', 'chair of cardiology', 'Chosen automatically: the clinician’s department') +
        row('Privileges · Dr. Reem', 'Recommended', 'ok'),
    },
    '05': {
      head: ['Credentials committee', 'Dr. Reem'],
      end:
        queue(
          ['Committee member · Huda', 'Approved', 'ok'],
          ['Committee member · Sami', 'Approved', 'ok'],
        ) + row('Deadline', 'On time', 'ok'),
    },
    '06': {
      head: ['Final sign-off', 'Medical director'],
      end:
        person('Laila', 'medical director', 'Every decision is on the request') +
        row('Privileges · Dr. Reem', 'Granted', 'ok'),
    },
    '07': {
      head: ['HIS access', 'Done by rule'],
      end: row('Privileges granted', 'Sent', 'sys') + row('HIS access · Dr. Reem', 'Opened', 'ok'),
    },
    groups: [
      {
        head: ['Background checks', 'Dr. Reem'],
        state: [
          ['Completed', 'ok'],
          ['Completed', 'ok'],
          ['In progress', 'wait'],
        ],
      },
      { head: ['Licence watch', 'Dr. Reem'], ok: true },
    ],
  },
  'procure-to-pay': {
    tracker: [
      'Office chairs · Yousef, Operations',
      'Requisition PR-4471, Jeddah warehouse',
      'Paid',
    ],
    stages: [
      'Requested',
      'Budget checked',
      'Approved',
      'Ordered',
      'Confirmed',
      'Received',
      'Matched',
      'Payment released',
      'Done',
    ],
    '01': {
      head: ['Purchase requisition', 'Requisition'],
      end:
        fld('Items', '40 office chairs') +
        fld('Cost centre', 'Operations') +
        send('Yousef · Operations', 'Submit request'),
    },
    '02': { head: ['Budget check', 'ERP'], end: row('Operations · budget', 'Available', 'sys') },
    '03': {
      head: ['Approval', 'Routed by amount'],
      end:
        person('Sara', 'department head', 'Added automatically by the amount') +
        row('Office chairs · Yousef', 'Approved', 'ok'),
    },
    '04': {
      head: ['Purchase order', 'Done by rule'],
      end:
        row('Requisition PR-4471', 'Approved', 'ok') +
        row('Purchase order in the ERP', 'Created', 'sys'),
    },
    '05': {
      head: ['Purchase order', 'Supplier portal'],
      end: fld('Delivery date', 'Thursday') + send('Supplier', 'Confirm'),
    },
    '06': {
      head: ['Receiving checklist', 'Warehouse'],
      end: queue(['Quantity: 40 of 40', 'Checked', 'ok'], ['Condition', 'Checked', 'ok']),
    },
    '07': {
      head: ['Three-way match', 'Compared by rule'],
      end: row('Order, receipt and invoice', 'Matched', 'sys'),
    },
    '08': {
      head: ['Payment', 'ERP'],
      end: row('Matched invoice', 'Scheduled', 'sys') + row('Payment', 'Released', 'ok'),
    },
    '09': {
      head: ['History', pill('Completed')],
      end: hist(
        ['Step 01', 'Yousef raised the requisition'],
        ['Step 03', 'Sara approved'],
        ['Step 04', 'Order created by rule'],
        ['Step 06', 'Goods received'],
        ['Step 07', 'Matched by rule'],
        ['Step 08', 'Payment released'],
      ),
    },
  },
  'supplier-registration': {
    tracker: [
      'Catering supplier · Noor',
      'Registration SR-1208, submitted on the portal',
      'Qualified',
    ],
    stages: [
      'Registered',
      'Form completed',
      'Company verified',
      'Portal access',
      'In the ERP',
      'Ready for orders',
    ],
    '01': {
      head: ['Supplier registration', 'Supplier portal'],
      end: fld('Category', 'Catering') + send('Noor · supplier', 'Register'),
    },
    '02': {
      head: ['Catering form', 'Category form'],
      end:
        fld('Food safety certificate', 'certificate.pdf') +
        fld('Insurance', 'insurance.pdf') +
        send('Noor · supplier', 'Submit'),
    },
    '03': {
      head: ['Company check', 'Business registry'],
      end: row('Registration and tax number', 'Verified', 'sys'),
    },
    '04': {
      head: ['Welcome', 'Supplier portal'],
      end: row('Portal access', 'Open', 'ok') + row('Supplier group: catering', 'Joined', 'sys'),
    },
    '05': {
      head: ['Supplier master', 'ERP'],
      end: row('Company details', 'Sent', 'sys') + row('Bank details', 'Sent', 'sys'),
    },
    '06': {
      head: ['History', pill('Completed')],
      end: hist(
        ['Step 01', 'Noor registered on the portal'],
        ['Step 02', 'Category form completed'],
        ['Step 03', 'Company verified'],
        ['Step 04', 'Accepted'],
        ['Step 05', 'Created in the ERP'],
      ),
    },
    groups: [
      {
        head: ['Qualification', 'SR-1208'],
        state: [
          ['Accepted', 'ok'],
          ['Confirmed', 'ok'],
          ['Reviewed', 'ok'],
        ],
      },
    ],
  },
};
