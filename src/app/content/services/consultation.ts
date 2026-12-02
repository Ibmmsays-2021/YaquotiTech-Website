// Consultation: we guide the client's own team to build the solution that fits them.
import type { Service } from '../types';

/** The site is English only: the Arabic slots repeat the English text. */
const both = (en: string) => ({ en, ar: en });
const list = (...en: readonly string[]) => ({ en, ar: en });

export const consultation: Service = {
  id: 'consultation',
  seoTitle: both('Software consultation for your team'),
  seoDescription: both(
    'We guide your team to choose, design and build the solution that fits you, from understanding the problem to launch, with a review at every step.',
  ),
  icon: 'compass',
  title: both('Consultation'),
  summary: both('We guide your team to build the solution that fits you.'),
  lead: both(
    'We sit with your team, help them choose and design the solution that fits you, and stay beside them while they build it. What they learn stays with you.',
  ),
  coverHead: both('Where we guide your team'),
  cover: [
    {
      icon: 'search',
      title: both('Understand the problem'),
      desc: both('Map how the work runs today, and find where it gets stuck and why.'),
    },
    {
      icon: 'compass',
      title: both('Choose the path'),
      desc: both('Build, buy, or extend what you have: compared by your needs, with evidence.'),
    },
    {
      icon: 'layers',
      title: both('Design the solution'),
      desc: both('How the parts fit together, where the data lives and how it is kept safe.'),
    },
    {
      icon: 'chart',
      title: both('Plan the work'),
      desc: both('Phases your team can manage, with the effort, risk and return of each.'),
    },
    {
      icon: 'code',
      title: both('Build it right'),
      desc: both('Standards to build by, and a review of each step before the next one starts.'),
    },
    {
      icon: 'users',
      title: both('Bring people along'),
      desc: both('Training and clear ownership, so the new way of working lasts.'),
    },
  ],
  phasesHead: both('How we go through it together'),
  phases: [
    {
      title: both('Understand'),
      desc: both('How the work runs today, and what it needs.'),
    },
    { title: both('Design'), desc: both('The solution that fits you, agreed before it is built.') },
    { title: both('Build'), desc: both('Your team builds, one step at a time.') },
    { title: both('Launch'), desc: both('The solution goes live, and people use it.') },
    { title: both('Grow'), desc: both('Your team takes it further.') },
  ],
  deliversHead: both('What your team has at the end'),
  delivers: list(
    'A solution that fits you, built by your own people',
    'The design, and the reasons behind each choice',
    'A plan in phases, with effort, risk and return',
    'Standards your team can use on the next one',
    'People who know how to run it and change it',
  ),
  consultation: {
    heading: both('Your team builds it. We guide the way.'),
    action: both('Tell us what you want to build'),
    kit: {
      ours: both('Yaquoti Tech'),
      theirs: both('Your team'),
      leads: both('Who leads'),
      together: both('Both together'),
      stages: [
        {
          share: 30,
          lead: 'ours',
          theirs: both('Shows how the work runs today'),
          ours: both('Asks, maps it and finds the real problem'),
        },
        {
          share: 50,
          lead: 'together',
          theirs: both('Decides between the options'),
          ours: both('Draws the options, with the good and bad of each'),
        },
        {
          share: 70,
          lead: 'theirs',
          theirs: both('Builds it, and learns by building'),
          ours: both('Shows the way and reviews each step'),
        },
        {
          share: 85,
          lead: 'theirs',
          theirs: both('Runs the launch and trains the users'),
          ours: both('Checks that it is ready and stands by'),
        },
        {
          share: 100,
          lead: 'theirs',
          theirs: both('Runs it and adds to it on their own'),
          ours: both('Answers when you ask'),
        },
      ],
    },
    what: {
      title: both('What is consultation?'),
      desc: both(
        'Advice often ends in a report. Ours ends in a solution that works, built by your own people. They know your business, we know how systems are built, and each learns from the other.',
      ),
      changesHead: both('What we bring'),
      changes: list(
        'A clear view of the problem',
        'Options, with the good and bad of each',
        'A design your team can build from',
        'A review at every step',
        'Training on your real work',
      ),
      staysHead: both('What stays yours'),
      stays: list('Every decision', 'The work, and the pace', 'The knowledge to carry on'),
    },
    method: {
      title: both('Built with you, not handed to you'),
      items: [
        {
          icon: 'target',
          title: both('Fit comes first'),
          desc: both(
            'We learn how you work, what you have and who will use it before we name any tool.',
          ),
        },
        {
          icon: 'users',
          title: both('They learn by building'),
          desc: both(
            'Your team does the work on your own project, with us beside them to show, review and correct.',
          ),
        },
        {
          icon: 'arrow',
          title: both('We step back'),
          desc: both('Our part gets smaller as theirs grows, until they carry on without us.'),
        },
      ],
    },
    starts: {
      title: both('Start from where you are'),
      desc: both('Every team comes from a different place. We join at the stage you are in.'),
      items: [
        {
          title: both('You have an idea'),
          desc: both(
            'We help you shape it, choose how to make it, and plan the first version your team can build.',
          ),
        },
        {
          title: both('You started, and it got stuck'),
          desc: both(
            'We find what holds it back, agree with your team on the way out, and guide them through it.',
          ),
        },
        {
          title: both('You have a system, and want it better'),
          desc: both(
            'We check its performance, security and upkeep, then help your team improve it, the most useful first.',
          ),
        },
      ],
    },
    cta: {
      title: both('What does your team want to build?'),
      desc: both('Tell us where you are today. We will help you find the way that fits you.'),
    },
  },
};
