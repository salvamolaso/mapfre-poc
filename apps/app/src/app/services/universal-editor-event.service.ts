import { Injectable, OnDestroy } from '@angular/core';

/**
 * Universal Editor Event Log Entry Interface
 */
export interface UniversalEditorEventLogEntry {
  timestamp: string;
  event: string;
  details?: unknown;
}

/**
 * Universal Editor Event Listener Configuration
 */
interface EventListenerConfig {
  element: HTMLElement | Document;
  event: string;
  handler: EventListener;
}

/**
 * Service for handling Universal Editor events and logging
 *
 * Reference: https://experienceleague.adobe.com/en/docs/experience-manager-cloud-service/content/implementing/developing/universal-editor/events
 *
 * This service provides:
 * - Event listener setup and management
 * - Event logging functionality
 * - Event log retrieval and printing
 * - Automatic cleanup on destroy
 */
@Injectable({
  providedIn: 'root'
})
export class UniversalEditorEventService implements OnDestroy {
  private eventLog: UniversalEditorEventLogEntry[] = [];
  private eventListeners: EventListenerConfig[] = [];
  private isInitialized = false;

  /**
   * Initialize Universal Editor event listeners
   * Call this method in ngAfterViewInit() of your component
   */
  initialize(): void {
    if (this.isInitialized) {
      console.warn('Universal Editor event listeners are already initialized');
      return;
    }

    // Universal Editor events bubble up to the BODY element
    const body = document.body;

    // Content Update Events
    const contentAddHandler = (e: Event) => {
      const customEvent = e as CustomEvent;
      this.logEvent('aue:content-add', customEvent.detail);
    };

    const contentDetailsHandler = (e: Event) => {
      const customEvent = e as CustomEvent;
      this.logEvent('aue:content-details', customEvent.detail);
    };

    const contentMoveHandler = (e: Event) => {
      const customEvent = e as CustomEvent;
      this.logEvent('aue:content-move', customEvent.detail);
    };

    const contentPatchHandler = (e: Event) => {
      const customEvent = e as CustomEvent;
      this.logEvent('aue:content-patch', customEvent.detail);
      // Refresh the page after content patch to reflect changes
      window.location.reload();
    };

    const contentRemoveHandler = (e: Event) => {
      const customEvent = e as CustomEvent;
      this.logEvent('aue:content-remove', customEvent.detail);
    };

    const contentUpdateHandler = (e: Event) => {
      const customEvent = e as CustomEvent;
      this.logEvent('aue:content-update', customEvent.detail);
      // Refresh the page after content update to reflect changes
      // Uncomment the line below if you want to auto-refresh on content update
      // window.location.reload();
    };

    // UI Events
    const uiPreviewHandler = (e: Event) => {
      const customEvent = e as CustomEvent;
      this.logEvent('aue:ui-preview', customEvent.detail);
    };

    const uiEditHandler = (e: Event) => {
      const customEvent = e as CustomEvent;
      this.logEvent('aue:ui-edit', customEvent.detail);
    };

    const uiViewportChangeHandler = (e: Event) => {
      const customEvent = e as CustomEvent;
      this.logEvent('aue:ui-viewport-change', customEvent.detail);
    };

    const initializedHandler = (e: Event) => {
      const customEvent = e as CustomEvent;
      this.logEvent('aue:initialized', customEvent.detail);
    };

    // Add event listeners to document body (events bubble up to BODY)
    body.addEventListener('aue:content-add', contentAddHandler);
    body.addEventListener('aue:content-details', contentDetailsHandler);
    body.addEventListener('aue:content-move', contentMoveHandler);
    body.addEventListener('aue:content-patch', contentPatchHandler);
    body.addEventListener('aue:content-remove', contentRemoveHandler);
    body.addEventListener('aue:content-update', contentUpdateHandler);
    body.addEventListener('aue:ui-preview', uiPreviewHandler);
    body.addEventListener('aue:ui-edit', uiEditHandler);
    body.addEventListener('aue:ui-viewport-change', uiViewportChangeHandler);
    body.addEventListener('aue:initialized', initializedHandler);

    // Store listeners for cleanup
    this.eventListeners.push(
      { element: body, event: 'aue:content-add', handler: contentAddHandler },
      { element: body, event: 'aue:content-details', handler: contentDetailsHandler },
      { element: body, event: 'aue:content-move', handler: contentMoveHandler },
      { element: body, event: 'aue:content-patch', handler: contentPatchHandler },
      { element: body, event: 'aue:content-remove', handler: contentRemoveHandler },
      { element: body, event: 'aue:content-update', handler: contentUpdateHandler },
      { element: body, event: 'aue:ui-preview', handler: uiPreviewHandler },
      { element: body, event: 'aue:ui-edit', handler: uiEditHandler },
      { element: body, event: 'aue:ui-viewport-change', handler: uiViewportChangeHandler },
      { element: body, event: 'aue:initialized', handler: initializedHandler }
    );

    console.log('✅ Universal Editor event listeners attached. Listening for:', [
      'aue:content-add',
      'aue:content-details',
      'aue:content-move',
      'aue:content-patch',
      'aue:content-remove',
      'aue:content-update',
      'aue:ui-preview',
      'aue:ui-edit',
      'aue:ui-viewport-change',
      'aue:initialized'
    ]);
    console.log('💡 Use window.universalEditorEvents.print() to see all events or window.universalEditorEvents.get() to get the event array');

    // Expose event log methods to window for easy console access
    this.exposeToWindow();

    this.isInitialized = true;
  }

  /**
   * Log a Universal Editor event to the console and store it in the event log
   * @param eventName - Name of the Universal Editor event
   * @param details - Optional event details
   */
  private logEvent(eventName: string, details?: unknown): void {
    const timestamp = new Date().toISOString();
    const logEntry: UniversalEditorEventLogEntry = { timestamp, event: eventName, details };
    this.eventLog.push(logEntry);
    console.log(`[${timestamp}] [Universal Editor] ${eventName}`, details || '');
  }

  /**
   * Get all logged Universal Editor events
   * @returns Array of event log entries
   */
  getEventLog(): UniversalEditorEventLogEntry[] {
    return [...this.eventLog]; // Return a copy to prevent external mutation
  }

  /**
   * Print all Universal Editor events to console in a formatted way
   */
  printEventLog(): void {
    console.group('📋 Universal Editor Events Log');
    console.log(`Total events: ${this.eventLog.length}`);
    if (this.eventLog.length > 0) {
      console.table(this.eventLog);
    } else {
      console.log('No Universal Editor events logged yet.');
    }
    console.groupEnd();
  }

  /**
   * Clear the event log
   */
  clearEventLog(): void {
    this.eventLog = [];
    console.log('🧹 Universal Editor event log cleared');
  }

  /**
   * Expose event log methods to window object for easy console access
   */
  private exposeToWindow(): void {
    (window as unknown as {
      universalEditorEvents?: {
        print: () => void;
        get: () => UniversalEditorEventLogEntry[];
        clear: () => void;
      }
    }).universalEditorEvents = {
      print: () => this.printEventLog(),
      get: () => this.getEventLog(),
      clear: () => this.clearEventLog()
    };
  }

  /**
   * Clean up event listeners
   * Automatically called when service is destroyed
   */
  ngOnDestroy(): void {
    this.cleanup();
  }

  /**
   * Manually cleanup event listeners
   * Call this method in ngOnDestroy() of your component if not using the service lifecycle
   */
  cleanup(): void {
    this.eventListeners.forEach(({ element, event, handler }) => {
      element.removeEventListener(event, handler);
    });
    this.eventListeners = [];
    this.isInitialized = false;
    console.log('🧹 Universal Editor event listeners removed');
  }
}
