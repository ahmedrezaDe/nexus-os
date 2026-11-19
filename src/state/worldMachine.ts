import { createMachine, assign } from 'xstate';

export const worldMachine = createMachine({
  id: 'world',
  initial: 'idle',
  context: {
    payloadId: null as string | null,
    activeObjectId: null as string | null,
    nexMessage: null as string | null,
    // Day 4: Progression Track
    indexedObjects: [] as string[], 
  },
  states: {
    idle: {
      on: {
        WALK: { target: 'walking' },
        INTERACT: {
          target: 'focusing',
          actions: assign({
            payloadId: ({ event }) => event.payloadId,
            activeObjectId: ({ event }) => event.activeObjectId,
          }),
        },
        // Track unique discoveries
        INDEX_OBJECT: {
          actions: assign({
            indexedObjects: ({ context, event }) => {
              // Prevent duplicates if they click the same terminal twice
              if (context.indexedObjects.includes(event.id)) {
                return context.indexedObjects;
              }
              return [...context.indexedObjects, event.id];
            }
          })
        },
        NEX_NOTIFY: {
          actions: assign({ nexMessage: ({ event }) => event.message })
        },
        CLEAR_NEX: {
          actions: assign({ nexMessage: null })
        }
      },
    },
    walking: {
      on: {
        ARRIVED: { target: 'idle' },
      },
    },
    focusing: {
      on: {
        FOCUS_COMPLETE: { target: 'interacting' },
      },
    },
    interacting: {
      on: {
        CLOSE: {
          target: 'idle',
          actions: assign({ payloadId: null, activeObjectId: null }),
        },
      },
    },
  },
});