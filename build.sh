set -e
APP=Payload/OpeningLab.app
mkdir -p "$APP"
xcrun -sdk iphoneos swiftc -parse-as-library -target arm64-apple-ios15.0 -O App.swift -o "$APP/OpeningLab"
cp Info.plist *.html *.js *.png "$APP/"
zip -qr OpeningLab.ipa Payload
