# Task 1 - Opening a file
def openFile():
    f = open("pythontextfile.txt", "r", encoding="utf-8")
    print(f.read()) # or content = f.read() -> print(content)
    f.close()
# openFile()

# Read characters from file
def openFileCharacters():
    f = open("pythontextfile.txt", "r")
    print(f.read(6))
    f.seek(0)
    print(f.read(6))
    f.close()
# openFileCharacters()


# Task 2 - Read lines
def openLines():
    f = open("pythontextfile.txt", "r", encoding='utf-8')
    lines = f.readlines()
    for line in lines:
        print(line, end="")
    f.close()
# openLines()

# Read characters from lines
def openCharFromLine():
    f = open("pythontextfile.txt", "r")
    lines = f.readlines()
    for line in lines:
        print(line[2:4])
    f.close()
# openCharFromLine()


# Task 3 - Find out is text is in the file
def findText():
    with open("pythontextfile.txt") as f:
        if "Harry" in f.read():
            print("Harry is on the first page.")
        else:
            print("Harry is not on the first page.")
    f.close()
# findText()


# Task 4 - Create a file
def createFile(fileName):
    f = open(fileName+".txt", "w")
    f.close()
# createFile("myWriteFile")


# Task 5 - Write in the file
def writeFile():
    f = open("myWriteFile.txt", "w+")
    f.write("Hello there.")
    f.seek(0)
    print(f.read())
    f.close()
# writeFile()


# Task 6 - Numbers from 1 to 10
def oneToTen():
    f = open("newFile.txt", 'w+')
    for i in range(1, 11):
        f.write(str(i) + " ")
    f.seek(0)
    print(f.read())
    f.close()
# oneToTen()


# Task 7 - Copy text without spaces
def removeSpaces():
    f = open("pythontextfile.txt", "r", encoding="utf-8")
    text = f.read().replace(" ", "")
    g = open("noSpaces.txt", "w+")
    g.write(text)
    g.seek(0)
    print(g.read())
    f.close()
    g.close()
# removeSpaces()


# Task 8 - Read last n lines of the text
def lastLines(n):
    f = open("pythontextfile.txt", "r", encoding="utf-8")
    lines = f.readlines()
    while n > 0:
        print(lines[-n], end="")
        n -= 1
    f.close()
# lastLines(5)


# Task 9 - Append text to a file
def appendFile():
    f = open("myWriteFile.txt", 'a+')
    f.write("\nThis is a new line.") # without \n it won't start a new line for the text
    f.seek(0)
    print(f.read())
    f.close()
# appendFile()


# Task 10 - Overwrite with new line
import os

def overWrite():
    f = open("myWriteFile.txt", "r")
    g = open("mytempWriteFile.txt", "w+")
    line = f.readline()
    x = line.find(".")
    g.write(line[0:x+1] + "\nThis is a new line.")
    f.close()
    f = open("myWriteFile.txt", "w+")
    g.seek(0)
    f.write(g.read())
    f.seek(0)
    print(f.read())
    f.close()
    g.close()
    os.remove("mytempWriteFile.txt")
# overWrite()