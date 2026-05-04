#!/usr/bin/env python3
"""
DOS-style Pomodoro Timer
A minimal, retro command-line pomodoro timer
"""

import time
import sys
import os

# DOS-style colors using ANSI escape codes
def clear_screen():
    os.system('cls' if os.name == 'nt' else 'clear')

def print_header():
    print("=" * 60)
    print(" " * 18 + "POMODORO TIMER v1.0")
    print("=" * 60)

def print_banner(text):
    print("\n" + "=" * 60)
    print(f" {text}")
    print("=" * 60 + "\n")

def format_time(seconds):
    mins = seconds // 60
    secs = seconds % 60
    return f"{mins:02d}:{secs:02d}"

def countdown(duration, label):
    """Run a countdown timer"""
    clear_screen()
    print_header()
    print_banner(label)
    
    try:
        for remaining in range(duration, 0, -1):
            mins = remaining // 60
            secs = remaining % 60
            
            # Create a simple progress bar
            total_bars = 40
            elapsed = duration - remaining
            filled = int((elapsed / duration) * total_bars)
            bar = "[" + "#" * filled + "-" * (total_bars - filled) + "]"
            
            # Print status
            sys.stdout.write("\r" + " " * 70)  # Clear line
            sys.stdout.write(f"\r  Time remaining: {mins:02d}:{secs:02d}  {bar}")
            sys.stdout.flush()
            
            time.sleep(1)
        
        # Time's up!
        sys.stdout.write("\r" + " " * 70)
        sys.stdout.write("\r  Time remaining: 00:00  " + "[" + "#" * total_bars + "]")
        print("\n\n  >>> TIME'S UP! <<<\n")
        
    except KeyboardInterrupt:
        print("\n\n  Timer interrupted.\n")
        return False
    
    return True

def main():
    # Default durations (in seconds)
    WORK_TIME = 25 * 60  # 25 minutes
    SHORT_BREAK = 5 * 60  # 5 minutes
    LONG_BREAK = 15 * 60  # 15 minutes
    
    pomodoro_count = 0
    
    clear_screen()
    print_header()
    print("\n  Welcome to Pomodoro Timer!")
    print("\n  Default settings:")
    print(f"    Work session:  25 minutes")
    print(f"    Short break:    5 minutes")
    print(f"    Long break:    15 minutes (every 4 pomodoros)")
    print("\n  Press Ctrl+C to exit at any time.")
    print("\n" + "=" * 60)
    input("\n  Press ENTER to start your first pomodoro...")
    
    try:
        while True:
            pomodoro_count += 1
            
            # Work session
            if not countdown(WORK_TIME, f"WORK SESSION #{pomodoro_count}"):
                break
            
            input("  Press ENTER to continue...")
            
            # Break time
            if pomodoro_count % 4 == 0:
                # Long break every 4 pomodoros
                if not countdown(LONG_BREAK, f"LONG BREAK (Completed {pomodoro_count} pomodoros)"):
                    break
            else:
                # Short break
                if not countdown(SHORT_BREAK, f"SHORT BREAK (Completed {pomodoro_count} pomodoros)"):
                    break
            
            input("  Press ENTER to start next pomodoro...")
    
    except KeyboardInterrupt:
        pass
    
    clear_screen()
    print_header()
    print(f"\n  Session complete! You finished {pomodoro_count} pomodoro(s).")
    print("\n  Keep up the good work!")
    print("\n" + "=" * 60 + "\n")

if __name__ == "__main__":
    main()
