import type { AppEvent, AppEventType } from './types'

type EventByType<TName extends AppEventType> = Extract<AppEvent, { type: TName }>
type EventHandler<TName extends AppEventType> = (event: EventByType<TName>) => void
type AnyHandler = (event: AppEvent) => void

class EventBus {
  private handlers = new Map<AppEventType, Set<AnyHandler>>()

  on<TName extends AppEventType>(type: TName, handler: EventHandler<TName>): () => void {
    if (!this.handlers.has(type)) {
      this.handlers.set(type, new Set())
    }
    this.handlers.get(type)!.add(handler as AnyHandler)
    return () => this.off(type, handler)
  }

  off<TName extends AppEventType>(type: TName, handler: EventHandler<TName>): void {
    this.handlers.get(type)?.delete(handler as AnyHandler)
  }

  emit<T extends AppEvent>(event: T): void {
    this.handlers.get(event.type)?.forEach(handler => handler(event))
  }

  clear(): void {
    this.handlers.clear()
  }
}

export const eventBus = new EventBus()
