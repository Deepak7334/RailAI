import sys

def main():
    if sys.platform == "win32":
        sys.stdout.reconfigure(encoding='utf-8')
    print("==================================================")
    print("     Hi, welcome to the Smart Railway Station!    ")
    print("==================================================\n")
    
    # Language Selection
    print("Please select your language / कृपया अपनी भाषा चुनें / தயவுசெய்து உங்கள் மொழியைத் தேர்ந்தெடுக்கவும்:")
    print("1. English")
    print("2. Hindi")
    print("3. Tamil")
    
    lang_choice = input("\nEnter your choice (1/2/3): ")
    
    if lang_choice == '1':
        source = input("Enter your starting station: ")
        destination = input("Enter your destination station: ")
        print(f"\n---> Booking confirmed from {source} to {destination}. <---")
        print("Thank you for booking your ticket. Have a safe journey!")
        
    elif lang_choice == '2':
        source = input("अपना प्रारंभिक स्टेशन दर्ज करें (Starting station): ")
        destination = input("अपना गंतव्य स्टेशन दर्ज करें (Destination station): ")
        print(f"\n---> {source} से {destination} तक की बुकिंग पक्की हो गई है। <---")
        print("अपना टिकट बुक करने के लिए धन्यवाद। आपकी यात्रा सुरक्षित हो!")
        
    elif lang_choice == '3':
        source = input("உங்கள் தொடக்க நிலையத்தை உள்ளிடவும் (Starting station): ")
        destination = input("உங்கள் சேருமிடத்தை உள்ளிடவும் (Destination station): ")
        print(f"\n---> {source} இலிருந்து {destination} க்கு முன்பதிவு உறுதிசெய்யப்பட்டது. <---")
        print("உங்கள் டிக்கெட்டை முன்பதிவு செய்ததற்கு நன்றி. பாதுகாப்பான பயணம்!")
        
    else:
        print("\nInvalid choice. Defaulting to English.")
        source = input("Enter your starting station: ")
        destination = input("Enter your destination station: ")
        print(f"\n---> Booking confirmed from {source} to {destination}. <---")
        print("Thank you for booking your ticket. Have a safe journey!")

if __name__ == "__main__":
    main()
