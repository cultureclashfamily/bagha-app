// Bagha's widgets: Home Screen (small, medium) and Lock Screen (rectangular, circular).
// The app shares the learner's progress in the App Group; Bagha's mood is worked out here as the
// day goes on, with the same rules as the app (sad in the evening without a lesson, crying after a missed day).
import SwiftUI
import WidgetKit

private let appGroup = "group.com.cultureclashfamily.bagha"

struct BaghaData: Decodable {
  var has: Int = 0
  var lastDone: Int = -1
  var startDay: Int = 0
  var streak: Int = 0
  var shields: Int = 0
  var happy: Int = 70
  var name: String = ""
  var rom: String = "Kita khobor?"
  var en: String = "How are you?"

  static func load() -> BaghaData {
    guard let raw = UserDefaults(suiteName: appGroup)?.string(forKey: "bagha"),
          let data = raw.data(using: .utf8),
          let d = try? JSONDecoder().decode(BaghaData.self, from: data) else { return BaghaData() }
    return d
  }
}

enum Mood { case happy, cheer, sad, crying, sleepy }

struct BaghaEntry: TimelineEntry {
  let date: Date
  let mood: Mood
  let streak: Int
  let doneToday: Bool
  let isNew: Bool
  let rom: String
  let en: String
}

// The same day number the app uses (local midnight to midnight).
private func realDay(_ d: Date) -> Int {
  let off = Double(TimeZone.current.secondsFromGMT(for: d))
  return Int(floor((d.timeIntervalSince1970 + off) / 86400))
}

private func entry(for b: BaghaData, at d: Date) -> BaghaEntry {
  let today = realDay(d)
  let hasDone = b.lastDone >= 0
  let base = hasDone ? b.lastDone : b.startDay - 1
  let gap = today - base
  let missed = max(0, gap - 1)
  let happy = max(5, min(100, b.happy - 15 * missed))
  let kept = gap == 0 || gap == 1 || (gap == 2 && b.shields > 0)
  let streak = hasDone && kept ? b.streak : 0
  let done = hasDone && b.lastDone == today
  let hr = Calendar.current.component(.hour, from: d)
  let mood: Mood
  if done { mood = (hr >= 21 || hr < 6) ? .sleepy : .cheer }
  else if b.has == 0 { mood = .happy }
  else if missed >= 2 || happy < 25 || (hasDone && !kept) { mood = .crying }
  else if missed >= 1 || happy < 45 || hr >= 17 { mood = .sad }
  else { mood = .happy }
  return BaghaEntry(date: d, mood: mood, streak: streak, doneToday: done, isNew: b.has == 0, rom: b.rom, en: b.en)
}

struct Provider: TimelineProvider {
  func placeholder(in context: Context) -> BaghaEntry {
    BaghaEntry(date: Date(), mood: .happy, streak: 12, doneToday: false, isNew: false, rom: "Kita khobor?", en: "How are you?")
  }
  func getSnapshot(in context: Context, completion: @escaping (BaghaEntry) -> Void) {
    completion(context.isPreview ? placeholder(in: context) : entry(for: BaghaData.load(), at: Date()))
  }
  // One entry now and one at the top of each hour for the next day, so Bagha's mood changes on time.
  func getTimeline(in context: Context, completion: @escaping (Timeline<BaghaEntry>) -> Void) {
    // Tells the app the widget is on a Home or Lock Screen, so it stops suggesting it.
    UserDefaults(suiteName: appGroup)?.set(String(Int(Date().timeIntervalSince1970)), forKey: "widgetSeen")
    let b = BaghaData.load()
    let now = Date()
    var entries = [entry(for: b, at: now)]
    let cal = Calendar.current
    if let nextHour = cal.nextDate(after: now, matching: DateComponents(minute: 0), matchingPolicy: .nextTime) {
      for i in 0..<24 {
        if let t = cal.date(byAdding: .hour, value: i, to: nextHour) { entries.append(entry(for: b, at: t)) }
      }
    }
    // Re-read the app's data every hour too, so the streak can't go stale if iOS skips a refresh.
    let again = cal.nextDate(after: now, matching: DateComponents(minute: 0), matchingPolicy: .nextTime) ?? now.addingTimeInterval(3600)
    completion(Timeline(entries: entries, policy: .after(again)))
  }
}

// Words and pictures for each mood.
extension BaghaEntry {
  var image: String {
    switch mood {
    case .happy: return "moodHappy"
    case .cheer: return "moodCheer"
    case .sad: return "moodSad"
    case .crying: return "moodCrying"
    case .sleepy: return "moodSleepy"
    }
  }
  var head: String {
    if isNew { return "Meet Bagha" }
    switch mood {
    case .happy: return "Ready to learn?"
    case .cheer: return "You did it!"
    case .sad: return "Don’t let me cry!"
    case .crying: return "You forgot me…"
    case .sleepy: return "Night night"
    }
  }
  var sub: String {
    if isNew { return "Tap to start learning" }
    switch mood {
    case .happy: return "3 minutes, any time"
    case .cheer: return "See you tomorrow"
    case .sad: return "Tap for today’s lesson"
    case .crying: return "Start a new streak today"
    case .sleepy: return "Lesson done. Sleep tight"
    }
  }
  var bigHead: String {
    if isNew { return "Meet Bagha" }
    switch mood {
    case .happy: return "Ready when you are!"
    case .cheer: return "You made me happy!"
    case .sad: return "I miss you…"
    case .crying: return "Where did you go?"
    case .sleepy: return "Sleeping happy"
    }
  }
  var bigSub: String {
    if isNew { return "Learn Sylheti, 3 minutes a day" }
    switch mood {
    case .happy, .sad: return "3 minutes keeps me happy"
    case .cheer: return "Same time tomorrow?"
    case .crying: return "A quick lesson will cheer me up"
    case .sleepy: return "Lesson done today"
    }
  }
}

private let warm = Color(red: 1, green: 0.85, blue: 0.66)
private let flameGold = Color(red: 1, green: 0.71, blue: 0.28)
private let mint = Color(red: 0.62, green: 0.89, blue: 0.75)
private let shade = Color(red: 0.07, green: 0.055, blue: 0.04)

struct StreakPill: View {
  let streak: Int
  var body: some View {
    HStack(spacing: 3) {
      Image(systemName: "flame.fill").font(.system(size: 11, weight: .bold)).foregroundStyle(streak > 0 ? flameGold : .gray)
      Text("\(streak)").font(.system(size: 14, weight: .heavy, design: .rounded)).foregroundStyle(.white)
    }
    .padding(.horizontal, 8).padding(.vertical, 3)
    .background(Capsule().fill(shade.opacity(0.55)))
    .overlay(Capsule().stroke(.white.opacity(0.28), lineWidth: 1))
  }
}

struct SmallView: View {
  let e: BaghaEntry
  var body: some View {
    VStack(alignment: .leading, spacing: 0) {
      StreakPill(streak: e.streak)
      Spacer(minLength: 0)
      Text(e.head).font(.system(size: 18, weight: .heavy, design: .rounded)).foregroundStyle(.white)
        .lineLimit(2).minimumScaleFactor(0.8).shadow(color: .black.opacity(0.45), radius: 3, y: 2)
      Text(e.sub).font(.system(size: 11.5, weight: .bold, design: .rounded)).foregroundStyle(warm).lineLimit(1).minimumScaleFactor(0.8).padding(.top, 2)
    }
    .padding(12)
    .frame(maxWidth: .infinity, maxHeight: .infinity, alignment: .leading)
  }
}

struct MediumView: View {
  let e: BaghaEntry
  var body: some View {
    VStack(alignment: .leading, spacing: 0) {
      HStack(spacing: 4) {
        Image(systemName: "flame.fill").font(.system(size: 12, weight: .bold)).foregroundStyle(e.streak > 0 ? flameGold : .gray)
        Text(e.streak == 1 ? "1-day streak" : "\(e.streak)-day streak").font(.system(size: 13, weight: .heavy, design: .rounded)).foregroundStyle(warm)
      }
      Text(e.bigHead).font(.system(size: 23, weight: .heavy, design: .rounded)).foregroundStyle(.white)
        .lineLimit(1).minimumScaleFactor(0.75).padding(.top, 6).shadow(color: .black.opacity(0.4), radius: 3, y: 2)
      Text(e.bigSub).font(.system(size: 12.5, weight: .semibold, design: .rounded)).foregroundStyle(.white.opacity(0.85)).lineLimit(1).minimumScaleFactor(0.8).padding(.top, 2)
      Spacer(minLength: 0)
      VStack(alignment: .leading, spacing: 1) {
        Text("Phrase of the day").font(.system(size: 9.5, weight: .heavy, design: .rounded)).foregroundStyle(mint)
        HStack(alignment: .firstTextBaseline, spacing: 6) {
          Text(e.rom).font(.system(size: 15, weight: .heavy, design: .rounded)).foregroundStyle(.white).lineLimit(1)
          Text(e.en).font(.system(size: 11, weight: .semibold, design: .rounded)).foregroundStyle(.white.opacity(0.78)).lineLimit(1)
        }
      }
      .padding(.horizontal, 10).padding(.vertical, 5)
      .background(RoundedRectangle(cornerRadius: 12).fill(.white.opacity(0.16)))
      .overlay(RoundedRectangle(cornerRadius: 12).stroke(.white.opacity(0.3), lineWidth: 1))
    }
    .frame(maxWidth: 200, maxHeight: .infinity, alignment: .leading)
    .padding(.horizontal, 15).padding(.vertical, 13)
    .frame(maxWidth: .infinity, alignment: .leading)
  }
}

struct SmallBackground: View {
  let e: BaghaEntry
  var body: some View {
    ZStack(alignment: .bottom) {
      Image(e.image).resizable().scaledToFill()
      LinearGradient(colors: [shade.opacity(0), shade.opacity(0.55), shade.opacity(0.9)], startPoint: .top, endPoint: .bottom).frame(height: 95)
    }
  }
}

struct MediumBackground: View {
  let e: BaghaEntry
  var body: some View {
    ZStack(alignment: .trailing) {
      shade
      // The picture's own left side fades out softly into the dark, so there's no visible edge.
      Image(e.image).resizable().scaledToFill().frame(width: 250).clipped()
        .mask(LinearGradient(stops: [.init(color: .clear, location: 0), .init(color: .black.opacity(0.35), location: 0.22), .init(color: .black, location: 0.6)], startPoint: .leading, endPoint: .trailing))
      LinearGradient(stops: [.init(color: shade.opacity(0.85), location: 0), .init(color: shade.opacity(0.5), location: 0.45), .init(color: shade.opacity(0), location: 0.7)], startPoint: .leading, endPoint: .trailing)
    }
  }
}

struct LockRect: View {
  let e: BaghaEntry
  var body: some View {
    HStack(spacing: 8) {
      Image(e.image).resizable().scaledToFill().frame(width: 44, height: 44).clipShape(Circle()).widgetAccentable()
      VStack(alignment: .leading, spacing: 1) {
        Text("\(e.streak)-day streak").font(.system(size: 14, weight: .heavy, design: .rounded))
        Text(e.doneToday ? "Lesson done" : "Lesson not done").font(.system(size: 12, weight: .semibold, design: .rounded)).opacity(0.85)
      }
      Spacer(minLength: 0)
    }
  }
}

struct LockCircle: View {
  let e: BaghaEntry
  var body: some View {
    ZStack {
      AccessoryWidgetBackground()
      VStack(spacing: 0) {
        Image(systemName: e.doneToday ? "flame.fill" : "flame").font(.system(size: 12, weight: .bold))
        Text("\(e.streak)").font(.system(size: 18, weight: .heavy, design: .rounded))
      }
    }
  }
}

struct BaghaWidgetView: View {
  @Environment(\.widgetFamily) var family
  let e: BaghaEntry
  var body: some View {
    switch family {
    case .accessoryRectangular: LockRect(e: e).containerBackground(.clear, for: .widget)
    case .accessoryCircular: LockCircle(e: e).containerBackground(.clear, for: .widget)
    case .systemMedium: MediumView(e: e).containerBackground(for: .widget) { MediumBackground(e: e) }
    default: SmallView(e: e).containerBackground(for: .widget) { SmallBackground(e: e) }
    }
  }
}

struct BaghaWidget: Widget {
  var body: some WidgetConfiguration {
    StaticConfiguration(kind: "BaghaWidget", provider: Provider()) { e in
      BaghaWidgetView(e: e).widgetURL(URL(string: "bagha://"))
    }
    .configurationDisplayName("Bagha")
    .description("See how Bagha feels, and keep your Sylheti streak going.")
    .supportedFamilies([.systemSmall, .systemMedium, .accessoryRectangular, .accessoryCircular])
    .contentMarginsDisabled()
  }
}

@main
struct BaghaWidgets: WidgetBundle {
  var body: some Widget { BaghaWidget() }
}
