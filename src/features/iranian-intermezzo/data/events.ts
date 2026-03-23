import type { EventDefinition } from '../../game/types'

export const iranianIntermezzoEvents: EventDefinition[] = [
  {
    id: 'caliphal-pressure',
    title: '哈里发施压',
    description: '哈里发秩序试图迫使地方势力重新宣誓效忠。',
    actorStances: ['defiant'],
    maxCaliphalAuthority: 30,
    options: [
      {
        id: 'defy-the-edict',
        text: '拒绝敕令',
        metricChanges: {
          localDynastyPower: 4,
          caliphalAuthority: -3,
        },
        legitimacyDelta: 2,
      },
    ],
  },
]
